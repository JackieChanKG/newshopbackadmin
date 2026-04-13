<template>
  <div class="ma-content-block lg:flex justify-between">
    <sa-table @selectRowKey="selectRowKey" ref="crudRef" :options="options" :columns="columns" :searchForm="searchForm"
      @resetSearch="resetSearch" isVisiableForm @loadingF="loadingF" @beforeSearch="beforeSearch">

      <template #expandArea="data">
         <div style="width:100%;">
          <a-spin :loading="!loading" style="width:100%;" >
            <a-descriptions  align="center" :column="3" title="" layout="vertical" bordered
              style="margin-bottom: 30px;">
              <a-descriptions-item label="产生奖金总额" :span="1">{{ data?.total_num ?? 0 }}</a-descriptions-item>
              <a-descriptions-item label="使用奖金总额" :span="1">{{ data?.use_num ?? 0 }}</a-descriptions-item>
              <a-descriptions-item label="当前剩余奖金总额" :span="1">{{ data?.not_use_num ?? 0 }}</a-descriptions-item>
            </a-descriptions>
          </a-spin>
         </div>
      </template>

      <template #tableSearch>
        <a-col :sm="16" :xs="24">
          <a-form-item field="create_time" label="日期">
            <a-range-picker v-model="searchForm.create_time" mode="month" format="YYYY-MM" :allow-clear="false"
              @change="refresh" show-confirm-btn ></a-range-picker>
          </a-form-item>
        </a-col>
      </template>
    </sa-table>
  </div>
</template>

<script setup>
import { onMounted, ref, reactive} from 'vue'
import mallApi from '@/api/system/mall'
import SaTable from '@cps/sa-table/index.vue'
defineOptions({
      name: 'widthDrawList'
}) 
const crudRef = ref()

const time = (new Date());
const nowTime = `${time.getFullYear()}-${time.getMonth() + 1}`;
const searchForm = ref({
  create_time : [nowTime, nowTime]
})

const options = reactive({
  api: mallApi.mall_order_reward_total,//表格数据接口
  operationColumnWidth: 200,//操作欄
  columnAlign: 'left',
  pageSimple: false,
  rowSelection: {
    type: 'checkbox',
    showCheckedAll: true,//是否显示全部
    onlyCurrent: false,//是否只选中當前頁
  },
  isExpand: false,//展開所有子樹
  showTools:false
})

const columns = reactive([])

const loading = ref(false) //是否加载完成
function loadingF(){
  loading.value = true
}

function beforeSearch(){
  loading.value = false;
}


const selectKey = ref([])
const selectRowKey = (e) => {
  selectKey.value = e
}

const resetSearch = () => {
  searchForm.value.create_time = [nowTime,nowTime]
  loading.value = false
}

const refresh = async () => {
  crudRef.value?.refresh()
  loading.value = false

}


onMounted(async () => {
  refresh()
})
</script>

<style scoped>
.icon {
  width: 1em;
}
</style>
