<template>
    <a-modal v-model:visible="modalInfo.visible" :width="isMobile?'100%':'1000px'" :title="modalInfo.title" :mask-closable="false"
        @ok="submit" :hide-cancel="true">
        <a-spin :loading="modalInfo.loading" tip="加载中，请稍后···">
            <a-row :gutter="20">
                <a-col :span="6">
                    <a-form-item label="关键词">
                        <a-input v-model="searchForm.keyword" placeholder="请输入" :allow-clear="true" />
                    </a-form-item>
                </a-col>
                <a-col :span="12">
                    <a-form-item label="日期">
                        <a-range-picker style="width:100%" show-time v-model="searchForm.date" :allow-clear="true" />
                    </a-form-item>
                </a-col>
                <a-col :span="6">
                    <a-space>
                        <a-button type="primary" @click="initPage"><icon-search />搜索</a-button>
                        <a-button  @click="reset"><icon-refresh />重置</a-button>
                    </a-space>
                   
                </a-col>
            </a-row>
            <div class="ma-content-block lg:flex justify-between" v-if="tableData && tableData.length > 0">
                <a-collapse :default-active-key="[0]" style="width: 960px;height:500px;overflow-y: scroll;"
                    :bordered="false">
                    <div v-for="(item, index) in tableData" :key="item.logs">
                        <a-collapse-item :header="item.date" :key="index">
                            <div v-for="(log, logIndex) in item.logs" :key="log.id">
                                <div> <span class="txt">{{ '【 ' + log.time_text + ' 】' }}</span> <span class="msg">{{
                                    log.msg }}</span></div>
                            </div>
                        </a-collapse-item>
                    </div>
                </a-collapse>
            </div>
            <div v-else style="width: 760px;text-align: center;font-size: 18px;line-height: 180px;">该管理员暫无操作日志</div>
        </a-spin>
    </a-modal>
</template>

<script setup>
import { onMounted, ref, reactive, computed } from 'vue'
import systemApi from '@/api/system/system'
import { useDevice } from '@/utils/device'  
const { isMobile } = useDevice() 
const modalInfo = ref({
    visible: false,
    title: '',
    loading: false
})
const searchForm = ref({
    date: [],
    keyword: '',
    admin_id: ''
})
const open = async (data) => {

    modalInfo.value.title = data.name + '的操作日志'
    modalInfo.value.visible = true
    searchForm.value.admin_id = data.id
    await initPage()
}
const tableData = ref([])
const indexList = ref([])
const initPage = async () => {
    modalInfo.value.loading = true
    indexList.value = []
    let params = { ...searchForm.value }
    const { data } = await systemApi.getSingleLog(params)
    const arrayData = Object.entries(data).map(([date, logs], index) => {
        indexList.value.push(Number(index));
        return { date, logs };
    });
    modalInfo.value.loading = false
    tableData.value = arrayData
}
const submit = () => {
    modalInfo.value.visible = false
}
const reset = () => {
    searchForm.value.date = []
    searchForm.value.keyword = ''
    initPage()
}
onMounted(async () => {
    initPage()
})
defineExpose({ open })
</script>

<style scoped>
:deep(.arco-collapse-item-header-title) {
    font-size: 23px !important;
    line-height: 30px;
    color: orangered;
}

.txt {
    color: #80aba9;
}

.msg {
    margin-left: 20px;
    font-size: 16px;
    line-height: 40px;
}
</style>