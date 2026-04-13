<template>
  <component is="a-modal" v-model:visible="visible" :width="isMobile ? '100%' : '80%'" :title="title" :mask-closable="false"
    :ok-loading="loading" @cancel="close" @before-ok="submit">
    <a-descriptions title="" :column="isMobile ? 1 : 4" bordered size="large">
      <a-descriptions-item label="SKU" :span="1">{{ detailForm?.sku }}</a-descriptions-item>
      <a-descriptions-item label="商品名称" :span="1">{{ detailForm?.sku_title }}</a-descriptions-item>
        <a-descriptions-item label="型号" :span="1">{{ detailForm?.sku_model }}</a-descriptions-item>
        <a-descriptions-item label="库存统计" :span="1">{{ detailForm?.surplus }}</a-descriptions-item>
    </a-descriptions>
    <sa-table ref="crudRef" :options="options" :columns="columns" :searchForm="searchForm">
      <template #tableSearch>

      </template>
    </sa-table>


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
const { isMobile } = useDevice()
const emit = defineEmits(["success"]);
const visible = ref(false);
const loading = ref(false);
const crudRef = ref()
const title = ref('')
const searchForm = ref({
  id: ''
})
const detailForm = ref({})

const options = reactive({
  api: AsApi.cangku_flow_list,//表格数据接口
  operationColumnWidth: 200,//操作欄
  showSearch: false,
  columnAlign: 'center',
  pageSimple: false,//是否展示操作欄有 以及工具欄
  isTreeTable: false,
  showLine: false,
  isExpand: false,//展開所有子樹
  operationColumn:false,
})

const columns = reactive([
  { title: 'SKU', dataIndex: 'id', width: 100 },
  { title: '时间', dataIndex: 'create_time', width: 150 },
  { title: '动作', dataIndex: 'action_text', width: 150 },
  { title: '数量', dataIndex: 'num', width: 150 },
  { title: '类型', dataIndex: 'type_text', width: 150 },
  { title: '备注', dataIndex: 'msg', width: 150 },
])
const open = async (data) => {
  searchForm.value.id = data.id
  visible.value = true;
  title.value = 'SKU进出流水'
  detailForm.value = { ...data }
  console.log('332',data);
  refresh()
};
const close = () => {
  visible.value = false
};
const refresh = async () => {
  crudRef.value?.refresh()
}
defineExpose({ open });
</script>