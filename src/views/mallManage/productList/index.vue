<template>
  <div class="ma-content-block lg:flex justify-between">
    <sa-table ref="crudRef" :options="options" :columns="columns" :searchForm="searchForm">
      <template #tableSearch>
        <a-col :sm="6" :xs="24">
          <a-form-item field="goods" label="ID|名称">
            <a-input v-model="searchForm.goods" placeholder="请输入" :allow-clear="true"
              @keydown.enter="refresh"></a-input>
          </a-form-item>
        </a-col>
      </template>
      <template #state="{ record }">
        <a-tag v-if="record.state == 1" color="green">上架</a-tag>
        <a-tag v-if="record.state == 0" color="orangered">下架</a-tag>
      </template>
      <template #data="{ record }">
       <a-image :src="record.thumb_photo" width="60" height="60"></a-image>
      </template>
      <template #stock="{ record }">
       <div v-for="(item, index) in record.sku_list">
         <div>{{ item.sku +' [ '+ item.sku_name+' ] '+ item.num }}</div>
       </div>
      </template>
      <template #operationAfterExtend="{ record }">
        <a-button type="primary" size="mini" shape="round" @click="handleContent(record)">多语言</a-button>
      </template>
    </sa-table>
    <!-- 编辑表单 -->
    <edit-form ref="editRef" @success="refresh" />
    <language ref="contentRef"></language>
  </div>
</template>

<script setup>
import { onMounted, ref, reactive, computed } from 'vue'
import mallApi from '@/api/system/mall'
 import SaTable from '@cps/sa-table/index.vue'
import { Message } from '@arco-design/web-vue'
import { throttle } from 'lodash';
import EditForm from './edit.vue'
import language from './language.vue'
import tools from '@/utils/tool'
defineOptions({
      name: 'productList'
}) 
const visible = ref(false)
const submitLoading = ref(false)
const crudRef = ref()
const editRef = ref()
const contentRef = ref()
const searchForm = ref({
  area_type: -1,
  goods: ''
})
const deleteForm = ref({ //刪除 确认彈窗
  id: '',
  pay_password: '',
})
const options = reactive({
  api: mallApi.goodsList,//表格数据接口
  operationColumnWidth: 150,//操作欄
  showSearch: true,
  columnAlign: 'center',
  pageSimple: false,//是否展示操作欄有 以及工具欄
  isTreeTable: false,
  add: {//頂部新增按鈕
    show: true,
    auth: ['/core/menu/save'],
    func: async () => {
      editRef.value?.open('add')
    },
  },
  edit: {//操作欄编辑按鈕
    show: true,
    auth: ['/core/menu/update'],
    func: async (record) => {
      editRef.value?.open('edit',record.id)
      editRef.value?.setFormData(record)
    },
  },
  delete: {//操作欄和頂部刪除按鈕
    show: false,
    auth: ['/core/menu/destroy'],
    func: throttle(async (params) => {
     
    }, 2000)
  },
  isExpand: false,//展開所有子樹
})
const columns = reactive([
  { title: 'ID', dataIndex: 'id', width: 100 },
  { title: '语言数量', dataIndex: 'lang_count', width: 180 },
  { title: '图片', dataIndex: 'data', width: 160 },
  { title: '名称', dataIndex: 'name', width: 180 },
  { title: '价格', dataIndex: 'price_text', width: 120 },
  { title: '版本', dataIndex: 'area_type_text', width: 180 },
  { title: '分类', dataIndex: 'cate_text', width: 180 },
  { title: '类型', dataIndex: 'type_text', width: 180 },
  { title: '状态', dataIndex: 'state', width: 180 },
  { title: '销量', dataIndex: 'sales', width: 180 },
  { title: 'SKU|库存', dataIndex: 'stock', width: 300 },
  { title: '创建时间', dataIndex: 'create_time', width: 180 },
])
const handleContent = (data) => {
  contentRef.value?.open(data)
}
const initPage = async () => {

}
const parasmData = ref({})
const getParasm = async () => {
  const { data } = await mallApi.goodsListParams()
  parasmData.value = { ...data }
  parasmData.value.area_type = tools.simpleTransformArray(data.area_type)
  parasmData.value.area_type.unshift({ value: -1, title: '全部' })
}
const refresh = async () => {
  crudRef.value?.refresh()
}


onMounted(async () => {
  initPage()
  refresh()
  getParasm()
})
</script>

<style scoped>
.icon {
  width: 1em;
}
</style>