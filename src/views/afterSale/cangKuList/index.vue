<template>
    <div class="ma-content-block lg:flex justify-between">
      <sa-table ref="crudRef" :options="options" :columns="columns" :searchForm="searchForm"  @resetSearch="resetSearch">
        <template #tableSearch>
         
        </template>
        <template #user="{record}">
         <div>UID:{{record.user_id}}</div>
         <div>会员名:{{record.user_name}}</div>
        </template>
        <template #operationAfterExtend="{record}">
          <a-button type="primary" size="mini" shape="round" @click="update(record)">编辑</a-button>
          <a-button type="primary" size="mini" shape="round" class="green_color" @click="total(record)">库存统计</a-button>
        </template>
      </sa-table>
      <!-- 编辑表单 -->
      <editForm ref="updateRef" @success="refresh" />
      <totalForm ref="totalRef" @success="refresh" />
    </div>
  </template>
  
  <script setup>
  import { onMounted, ref, reactive, computed,watch } from 'vue'
  import AsApi from '@/api/system/afterSale'
  import { Message } from '@arco-design/web-vue'
  import SaTable from '@cps/sa-table/index.vue'
  import { throttle } from 'lodash';
  import tool from '@/utils/tool'
  import editForm from './editForm.vue'
  import totalForm from './total.vue'
  defineOptions({
      name: 'cangKuList'
}) 
  const crudRef = ref()
  const totalRef = ref()
  const updateRef=ref()
  const searchForm = ref({
    order:'',
    user:'',
    code:'',
    uid:'',
  })  
  const options = reactive({
    api: AsApi.cangku_list,//表格数据接口
    operationColumnWidth: 200,//操作欄
    showSearch:false,
    columnAlign: 'center',
    pageSimple: false,//是否展示操作欄有 以及工具欄
    isTreeTable:false,
    showLine:false,
    isExpand: false,//展開所有子樹
  })
  
  const columns = reactive([
    { title: 'ID', dataIndex: 'id', width: 100 },
    { title: '仓库名', dataIndex: 'name', width: 100 },
    { title: '类型', dataIndex: 'type_text', width: 100 },
    { title: '地区', dataIndex: 'area_text', width: 150 },
    { title: '状态', dataIndex: 'state_text', width: 150 },
    { title: '保有SKU条数', dataIndex: 'sku_total', width: 150 },
    { title: '仓库地址', dataIndex: 'address', width: 150 },
    { title: '负责人', dataIndex: 'true_name', width: 150 },
    { title: '电话', dataIndex: 'mobile', width: 150 },
    { title: '发货时效', dataIndex: 'prescription', width: 150 },
    { title: '创建时间', dataIndex: 'create_time', width: 150 },
  ])
  
  const update=async(record)=>{
    updateRef.value?.open(record)
  }
  const total=(datas)=>{
    totalRef.value?.open(datas)
  }
  const paramsData=ref({})
  const getParams=async()=>{
   
  }
  const refresh = async () => {
    crudRef.value?.refresh()
  }
  const resetSearch=()=>{
    
  }
  onMounted(async () => {
    refresh()
    getParams()
  })
  </script>
  
  <style scoped>
  .icon {
    width: 1em;
  }
  </style>
  