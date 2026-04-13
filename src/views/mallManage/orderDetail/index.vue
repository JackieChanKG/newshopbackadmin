<template>
    <div>
        <sa-table ref="crudRef" :options="options" :columns="columns" :searchForm="searchForm"
            @resetSearch="resetSearch">
            <template #tableSearch>
                <a-col :sm="6" :xs="24">
                    <a-form-item field="order" label="订单信息">
                        <a-input v-model="searchForm.order" placeholder="请输入" @keydown.enter="refresh"></a-input>
                    </a-form-item>
                </a-col>
                <a-col :sm="6" :xs="24">
                    <a-form-item field="transaction_no" label="交易单号">
                        <a-input v-model="searchForm.transaction_no" placeholder="请输入"
                            @keydown.enter="refresh"></a-input>
                    </a-form-item>
                </a-col>
                <a-col :sm="6" :xs="24">
                    <a-form-item field="user" label="会员账号">
                        <a-input v-model="searchForm.user" placeholder="会员账号" @keydown.enter="refresh"></a-input>
                    </a-form-item>
                </a-col>
                <a-col :sm="6" :xs="24">
                    <a-form-item field="uid" label="会员UID">
                        <a-input v-model="searchForm.uid" placeholder="会员UID" @keydown.enter="refresh"></a-input>
                    </a-form-item>
                </a-col>
                <a-col :sm="6" :xs="24">
                    <a-form-item field="pay_state" label="支付状态">
                        <sa-select v-model="searchForm.pay_state" :data="paramsData.pay_state"
                            @change="selectChange($event, 'pay_state')"></sa-select>
                    </a-form-item>
                </a-col>
                <a-col :sm="6" :xs="24">
                    <a-form-item field="order_state" label="订单状态">
                        <sa-select v-model="searchForm.order_state" :data="paramsData.order_state"
                            @change="selectChange($event, 'order_state')"></sa-select>
                    </a-form-item>
                </a-col>
                <a-col :sm="6" :xs="24">
                    <a-form-item field="order_type" label="订单类型">
                        <sa-select v-model="searchForm.order_type" :data="paramsData.order_type"
                            @change="selectChange($event, 'order_type')"></sa-select>
                    </a-form-item>
                </a-col>
                <a-col :sm="6" :xs="24">
                    <a-form-item field="shipping_time" label="发货日期">
                        <a-range-picker v-model="searchForm.shipping_time" format="YYYY-MM-DD" :allow-clear="true"
                            @change="refresh"></a-range-picker>
                    </a-form-item>
                </a-col>
                <a-col :sm="6" :xs="24">
                    <a-form-item field="create_time" label="下单时间">
                        <a-range-picker v-model="searchForm.create_time" format="YYYY-MM-DD" :allow-clear="true"
                            @change="refresh"></a-range-picker>
                    </a-form-item>
                </a-col>
                <a-col :sm="6" :xs="24">
                    <a-form-item field="date" label="支付时间">
                        <a-range-picker v-model="searchForm.date" format="YYYY-MM-DD" :allow-clear="true"
                            @change="refresh"></a-range-picker>
                    </a-form-item>
                </a-col>
            </template>
            <template #order_total_cny="{record}">
                <div v-if="record.pay_state<2">0</div>
                <div v-else>{{ record.order_total_cny }}</div>
            </template>
            <template #pay_state="{record}">
                <div >{{ record.pay_state_text }}</div>
            </template>
            <template #order_state="{record}">
                <div >{{ record.order_state_text }}</div>
            </template>
            <!-- <template #tableAfterButtons>
                <a-button type="primary" :loading="exportLoading" status="warning" style="padding:0 20px;"
                    @click="exportExcel"><icon-share-external />导出</a-button>

            </template> -->
        </sa-table>
    </div>
</template>

<script setup>
import { onMounted, ref, reactive, computed, watch } from 'vue'
import mallApi from '@/api/system/mall'
import SaTable from '@cps/sa-table/index.vue'
import SaSelect from '@cps/sa-select/index.vue'
import { Message } from '@arco-design/web-vue'
import { throttle } from 'lodash';
import tool from '@/utils/tool';
defineOptions({
    name: 'orderDetail'
})
const crudRef = ref()
const exportLoading = ref(false)
const searchForm = ref({
    order: '',
    transaction_no: '',
    user: '',
    pay_state: 99,
    order_state: 99,
    order_type: 99,
    shipping_time: [],//发货
    create_time: [],//下单
    date: [],//支付
    uid: '',

})
const options = reactive({
    api: mallApi.mall_order_detail,//表格数据接口
    operationColumnWidth: 120,//操作欄
    showSearch: true,
    columnAlign: 'left',
    pageSimple: false,//是否展示操作欄有 以及工具欄
    isTreeTable: false,
    isExpand: false,//展開所有子樹
    operationColumn: false,
    showSort: false,
    fieldShow:true
})
const columns = reactive([

])

const refresh = async () => {
    crudRef.value?.refresh()
}
const resetSearch = () => {

}
const selectChange = (e, field) => {
    if (e === undefined || e === null || e === '') {
        searchForm.value[field] = 99
    }
    refresh()
}
const paramsData = ref({})
const fieldList = ref([])
const getField = async () => {
    const { data } = await mallApi.mall_order_detail()
    fieldList.value = { ...data.field }
    columns.length = []
    columns.length = 0
    data.field?.forEach((itm) => {
        if (itm.field) {
            columns.push({ title: itm.name, dataIndex: itm.field, width: 200,checked:true })
        }
    })
}

const getParams = async () => {
    const { data } = await mallApi.mall_order_detail_config()
    paramsData.value = { ...data }
    paramsData.value.pay_state = tool.toArray_value(data.pay_state)
    paramsData.value.pay_state.unshift({ value: 99, title: '全部' })
    paramsData.value.order_state = tool.simpleTransformArray(data.order_state)
    paramsData.value.order_state.unshift({ value: 99, title: '全部' })
    paramsData.value.order_type = tool.simpleTransformArray(data.order_type)
    paramsData.value.order_type.unshift({ value: 99, title: '全部' })
    console.log('11', paramsData.value);
}
const exportExcel = throttle(async () => {
    try {
        exportLoading.value = true
        const result = await tool.downloadFile('/shop/admin/order_preview/export', searchForm.value, '订单详情')
    } finally {
        exportLoading.value = false
    }
}, 3000)
onMounted(async () => {
    refresh()
    getParams()
    getField()
})
</script>

<style scoped>
.icon {
    width: 1em;
}
</style>