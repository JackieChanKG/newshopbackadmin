<template>
  <component is="a-modal" v-model:visible="visible" :width="isMobile?'100%':'1200px'" :title="title" :mask-closable="false"
    :ok-loading="loading" @cancel="close" @before-ok="submit" >
    <div style="height: 70vh;overflow-y: scroll;">
      <a-descriptions title="主体信息" :column="isMobile?1:4" bordered size="large">
      <a-descriptions-item label="会员UID" :span="1">{{ detailInfo.info?.user_id }}</a-descriptions-item>
      <a-descriptions-item label="会员名" :span="1">{{ detailInfo.info?.user?.user_name }}</a-descriptions-item>
      <a-descriptions-item label="真实姓名" :span="1">{{ detailInfo.info?.user?.true_name }}</a-descriptions-item>
      <a-descriptions-item label="国家地区" :span="1">{{ detailInfo.info?.area?.name }}</a-descriptions-item>
      <a-descriptions-item label="主订单ID" :span="1">{{ detailInfo.info?.orderInfo?.id }}</a-descriptions-item>
      <a-descriptions-item label="主订单号" :span="1">{{ detailInfo.info?.orderInfo?.order_sn }}</a-descriptions-item>
      <a-descriptions-item label="申请时间" :span="1">{{ detailInfo.info?.create_time }}</a-descriptions-item>
      <a-descriptions-item label="售后状态" :span="1">{{ detailInfo.info?.state_text }} 【 {{ detailInfo.info?.type_text
      }} 】</a-descriptions-item>
      <a-descriptions-item label="会员会员反馈描述" :span="4">{{ detailInfo.info?.describe }}</a-descriptions-item>
    </a-descriptions>
    <div v-if="detailInfo.fileData && detailInfo.fileData.length>0">
      <div style="margin:10px 0">反馈图片｜视频</div>
      <div style="width: 100%; display: flex;">
        <div >
          <a-carousel :style="{ height: '530px', width: '300px' }" @change="change">
            <a-carousel-item v-for="(file, index) in detailInfo.fileData">
              <div v-if="file.type == 'image'">
                <a-image fit="fill" :src="file.path" height="500px" width="300" :show-loader="true">

                </a-image>
              </div>
              <div v-else-if="file.path.includes('.m3u8')" style="height: 500px;width: 300px;">
                  <sa-video title="" :src="src" :type="type" ></sa-video>
              </div>
              <div v-else>
                <video controls>
                    <source :src="file.path" type="video/mp4" style="height: 500px;width: 300px;"></source>
                </video>
              </div>
            </a-carousel-item>
          </a-carousel>
        </div>

      </div>
    </div>
    <div style="margin:10px 0">商品信息</div>
    <a-table :columns="columns" :data="detailInfo.sku_list" :stripe="true" :pagination="false">

    </a-table>
    </div>
   


  </component>
</template>

<script setup>
import { ref, reactive, computed, watch, onBeforeUnmount, onMounted } from "vue";
import { Message } from "@arco-design/web-vue";
import AsApi from '@/api/system/afterSale'
import { throttle } from "lodash";
import videojs from 'video.js';
import tool from '@/utils/tool'
import ENUMS from '@/utils/enums'
import { useDevice } from '@/utils/device'  
const { isMobile } = useDevice() 
const src = ref('')
const type = ref('')
const emit = defineEmits(["success"]);
const visible = ref(false);
const loading = ref(false);
const spinLoading = ref(false)
let title = computed(() => {
  return "详情"
});
const columns = reactive([
  { title: 'ID', dataIndex: 'id', width: 200 },
  { title: 'SKU', dataIndex: 'sku', width: 200 },
  { title: '商品名称', dataIndex: 'goods_name', width: 200 },
  { title: '数量', dataIndex: 'num', width: 200 },
  { title: '收货状态', dataIndex: 'receive_state_text', width: 200 },
  { title: '检查状态', dataIndex: 'state_text', width: 200 },
])
const detailInfo = ref({})
const getData = async (id) => {////在頁面打開之前須加載完成要不然播放报錯
  const { data } = await AsApi.sign_for_detail(id)
  detailInfo.value = { ...data }
  if (detailInfo.value.fileData && detailInfo.value.fileData.length > 0 && detailInfo.value.fileData[0].type != 'image') {
    if (detailInfo.value.fileData[0].path.includes('.m3u8')) { 
      const link_media = detailInfo.value.fileData[0]
      type.value =await getFileTypeFromUrl(link_media.path)
      src.value = link_media.path
    }
  }
    visible.value = true;
}
// 打开弹框
const open = async (data) => {
  // visible.value = true;
  detailInfo.value={}
  spinLoading.value = true
  await getData(data.id)
};
function change(e1, e2, e3) {
  const link_media = detailInfo.value?.fileData[e1 - 1]
  if (!link_media.path) return Message.error('獲取連接失敗')
  if (link_media.type != 'image') {
    type.value = getFileTypeFromUrl(link_media.path)
    src.value = link_media.path
  }
}
function getFileTypeFromUrl(url) {
  const fileName = url.split('/').pop();
  const fileType = fileName.split('.').pop();
  return fileType;
}
// 关闭弹窗
const close = () => {
  visible.value = false
};
defineExpose({ open, getData });
</script>
<style lang="less" scoped>
:deep(.arco-carousel-arrow-left){
  background-color:#70a1ff !important;
}
:deep(.arco-carousel-arrow-right) {
  background-color:#70a1ff !important;
}
</style>