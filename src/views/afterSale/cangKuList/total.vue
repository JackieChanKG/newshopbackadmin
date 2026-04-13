<template>
  <component is="a-modal" v-model:visible="visible" :width="isMobile?'100%':'80%'" :title="title" :mask-closable="false"
    :ok-loading="loading" @cancel="close" @before-ok="submit" >
    <sa-table ref="crudRef" :options="options" :columns="columns" :searchForm="searchForm" >
      <template #tableSearch>
       
      </template>
      <template #operationAfterExtend="{record}">
        <a-button type="primary" size="mini" shape="round" @click="update(record)">编辑</a-button>
        <a-button type="primary" size="mini" shape="round" class="green_color" @click="flow(record)">查看流水</a-button>
      </template>
    </sa-table>
    <flow_form ref="flowRef" @success="refresh" ></flow_form>
    <total_edit ref="editRef" @success="refresh" ></total_edit>



  </component>
</template>

<script setup>
import { ref, reactive, computed, watch, onBeforeUnmount, onMounted } from "vue";
import { Message } from "@arco-design/web-vue";
import SaRadio from '@cps/sa-radio/index.vue'
import AsApi from '@/api/system/afterSale'
  import SaTable from '@cps/sa-table/index.vue'
import { throttle } from "lodash";
import tool from '@/utils/tool'
import ENUMS from '@/utils/enums'
import { useDevice } from '@/utils/device'  
import flow_form from './flow.vue'
import total_edit from './total_edit.vue'
const { isMobile } = useDevice() 
const emit = defineEmits(["success"]);
const visible = ref(false);
const loading = ref(false);
const flowRef=ref()
const crudRef = ref()
const editRef=ref()
const title=ref('')
const searchForm = ref({
    id:''
  })  
  const options = reactive({
    api: AsApi.cangku_stock_list,//表格数据接口
    operationColumnWidth: 200,//操作欄
    showSearch:false,
    columnAlign: 'center',
    pageSimple: false,//是否展示操作欄有 以及工具欄
    isTreeTable:false,
    showLine:false,
    isExpand: false,//展開所有子樹
  })
  
  const columns = reactive([
    { title: 'id', dataIndex: 'id', width: 100 },
    { title: '名称', dataIndex: 'sku_title', width: 150 },
    { title: 'SKU', dataIndex: 'sku_model', width: 150 },
    { title: '入库总数', dataIndex: 'jin_huo_total', width: 150 },
    { title: '出库总数', dataIndex: 'chu_huo_total', width: 150 },
    { title: '可用库存', dataIndex: 'surplus', width: 150 },
    { title: '预警库存', dataIndex: 'warning_num', width: 150 },
  ])
const open = async (data) => {
  searchForm.value.id=data.id
  visible.value = true;
  title.value=data.name+' 仓库统计'
  refresh()
};
const flow = (data) => { 
    flowRef.value?.open(data)
}
const update = (data) => { 
  editRef.value?.open(data)
}
const close = () => {
  visible.value = false
};
const refresh = async () => {
    crudRef.value?.refresh()
  }
defineExpose({ open });
</script>