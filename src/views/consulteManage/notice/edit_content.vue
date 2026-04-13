<template>
  <component is="a-modal" v-model:visible="visible" :width="isMobile ? '100%' : '85%'" :title="title"
    :mask-closable="false" :ok-loading="loading" @cancel="close" @before-ok="submit">
    <!-- 表单信息 start -->
    <div style="max-height: 70vh;overflow: auto;">
      <a-spin :loading="spinloading" :tip="tips">
        <a-form ref="formRef" :model="formData" :rules="rules" :auto-label-width="true">
          <a-form-item label="语言" field="lang_id">
            <sa-radio :valueKey="'id'" :titleKey="'title'" :data="paramsData.lang" v-model="formData.lang_id"
              placeholder="请选择"></sa-radio>
          </a-form-item>
          <a-form-item label="标题" field="title">
            <a-input v-model="formData.title" placeholder="请输入" />
          </a-form-item>
          <a-form-item label="简述" field="desc">
            <a-textarea v-model="formData.desc" placeholder="请输入" />
          </a-form-item>
          <a-form-item label="富文本是否轉圖片" field="desc_use_img">
            <sa-radio :data="ENUMS.IS" v-model="formData.desc_use_img" placeholder="請選擇"></sa-radio>
          </a-form-item>
          <a-form-item label="詳情" field="content">
            <div class="box">
              <ma-wangEditor v-if="visible" class="editor_box"
              :style="{ width: formData.desc_use_img == 1 && formData.content!='<p><br></p>'  == 1 && formData.content!='' ? '70%' : '100%' }" :height="700"
                v-model="formData.content"></ma-wangEditor>
                <div style="display: flex;gap:20px;flex-direction: column;" v-if="formData.desc_use_img == 1 && formData.content!='<p><br></p>' && formData.content!=''">
                <a-button type="primary" @click="reDone">{{ formData.desc_img.length>0?'重新生成':'生成' }}</a-button>
                <img src="../right.png" style="width: 100px;height: 50px;" />
              </div>  
              <div class="phone" v-if="formData.desc_use_img == 1 && formData.content!='<p><br></p>' && formData.content!=''">
                <div class="scroll-box">
                  <div v-for="(itm, index) in formData.desc_img" :key="index">
                    <img :src="itm" class="imags"></img>
                  </div>
                </div>
              </div>
            </div>
          </a-form-item>
        </a-form>
      </a-spin>
    </div>
  </component>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue'
import { Message } from '@arco-design/web-vue'
import noticeApi from '@/api/message/notice'
import SaRadio from '@cps/sa-radio/index.vue'
import MaWangEditor from '@cps/ma-wangEditor/index.vue'
import ENUMS from '@/utils/enums'
import tool from '@/utils/tool';
import { useDevice } from '@/utils/device'
const { isMobile } = useDevice()
import { throttle } from 'lodash'
const paramsData = ref([])
const spinloading = ref(false)
const tips = ref('')
const getParams = async (id) => {
  const { data } = await noticeApi.addNoticeLangParams(id)
  paramsData.value = data
  console.log(1, paramsData.value);
}
const emit = defineEmits(['success'])
// 引用定义
const formRef = ref()
const mode = ref('')
const visible = ref(false)
const loading = ref(false)
let title = computed(() => {
  return (mode.value == 'add' ? '新增' : '编辑')
})
// 表单信息
const formData = reactive({
  lang_id: '',
  title: '',
  desc: '',
  id: '',
  main_id: '',
  content: '',
  desc_img: [],
  desc_use_img: 0,
})
// 验证规则
const rules = ref({
  lang_id: [{ required: true, message: '请输入' }],
  title: [{ required: true, message: '请输入' }],
  desc_use_img: [{ required: true, message: '請選擇' }],
});
// 打开弹框
const open = async (type = 'add', main_id, data = {}) => {
  tips.value = "數據正在加載中,請稍候"
  spinloading.value = true
  mode.value = type
  visible.value = true
  formRef.value.resetFields()
  formData.main_id = main_id
  await initPage()
  await getParams(main_id)
  formData.desc_img.length=0
  if (type == 'add') {
  } else {
    formData.id = data.id
  }
  await setFormData(data)
  if (formData.desc_img.length==0 &&formData.content != '<p><br></p>' && formData.content!='') { 
      const response = await tool.htmlToMultiImage(1000, formData.content)
      formData.desc_img = response
  }
  spinloading.value = false

}
// 初始化页面数据
const initPage = async () => {
}

// 设置数据
const setFormData = async (data) => {
  for (const key in formData) {
    if (data[key] != null && data[key] != undefined) {
      formData[key] = data[key]
      if (key == 'data') {
        formData['video_url'] = data[key]
      }
    }
  }
  console.log('111', formData);
}
const reDone =  async() => { 
  tips.value = "正在生成圖片，請稍候..."
  spinloading.value = true;
  if (formData.content != '<p><br></p>' && formData.content!='') {
    formData.desc_img.length = 0
    const response = await tool.htmlToMultiImage(1000, formData.content)
    formData.desc_img = response
  } else { 
    Message.error('請輸入詳情內容')
  }
  spinloading.value = false
}

// 数据保存
const submit = throttle(async (done) => {
  const validate = await formRef.value?.validate()
  if (!validate) {
    loading.value = true
    try {
      if (formData.desc_use_img == 1 && formData.desc_img.length==0) {
        if (formData.content == '<p><br></p>' || formData.content=='') {
          Message.warning('請先輸入內容');
          return;
        }
        tips.value = "正在生成圖片，請稍候...";
        spinloading.value = true;
        formData.desc_img.length = 0
        const response = await tool.htmlToMultiImage(1000, formData.content)
        formData.desc_img = response
        console.log('接收的切片數據', response);
        try {
          let data = { ...formData };
          let result = {}
          if (mode.value === 'add') {
            data.id = ''
            result = await noticeApi.addNoticeLang(data)
          } else {
            // 修改数据
            result = await noticeApi.updateNoticeLang(data)
          }
          if (result.code === 200) {
            Message.success('操作成功')
            emit('success')
            done(true)
          }
          setTimeout(() => {
            loading.value = false
          }, 500)
          spinloading.value = false
          done(true)
        } catch {
          loading.value = false
          spinloading.value = false
        }
      } else {
        let data = { ...formData };
        let result = {}
        if (mode.value === 'add') {
          data.id = ''
          result = await noticeApi.addNoticeLang(data)
        } else {
          // 修改数据
          result = await noticeApi.updateNoticeLang(data)
        }
        if (result.code === 200) {
          Message.success('操作成功')
          emit('success')
          done(true)
        }
        setTimeout(() => {
          loading.value = false
        }, 500)
      }

    } catch {
      loading.value = false
    }
  }
  done(false)
}, 100)

// 关闭弹窗
const close = () => (visible.value = false)

defineExpose({ open, setFormData })
</script>
<style lang="less" scoped>
.box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;

  .editor_box {
    width: 70%;
  }

  .phone {
    background-image: url('@/assets/image/phone.png');
    width: 32%;
    height: 780px;
    position: relative;
    background-repeat: no-repeat;
    background-size: 100% 100%;

    .scroll-box {
      position: absolute;
      top: 45px;
      left: 1vw;
      width: 90%;
      height: 690px;
      overflow-y: auto;
      scrollbar-width: thin;
    }

    .imags {
      display: block;
      width: 100%;
      height: auto;
    }

    .scroll-box::-webkit-scrollbar {
      width: 0 !important;
      display: none;
    }
  }

}
</style>