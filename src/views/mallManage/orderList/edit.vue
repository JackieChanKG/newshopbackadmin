<template>
  <component is="a-modal" v-model:visible="visible" :width="isMobile?'100%':'1000px'" :title="title" :mask-closable="false"
    :ok-loading="loading" @cancel="close" @before-ok="submit">
    <!-- 表单信息 start -->
    <a-form ref="formRef" :model="formData" :rules="rules" :auto-label-width="true" >
      <a-form-item label="台湾ERP状态" field="invoice_state">
        <!-- <sa-select v-model="formData.invoice_state" :data="ERP_STATE"></sa-select> -->
         <sa-radio v-model="formData.invoice_state" :data="ERP_STATE"></sa-radio>
      </a-form-item>
      <a-form-item label="操作密码" field="admin_pay_password">
        <a-input-password v-model="formData.admin_pay_password" placeholder="请输入" />
      </a-form-item>
      <a-form-item label="谷歌验证码" field="google_code">
        <a-input v-model="formData.google_code" placeholder="请输入" />
      </a-form-item>


    </a-form>
    <!-- 表单信息 end -->
  </component>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { Message } from '@arco-design/web-vue'
import mallApi from '@/api/system/mall'
import ENUMS from '@/utils/enums'
import { throttle } from 'lodash'
import tool from '@/utils/tool'
import { useDevice } from '@/utils/device'  
const { isMobile } = useDevice() 
const paramsData = ref({})
// 获取角色组列表
const getParams = async () => {
 
}
const ERP_STATE=[
  {value:1,title:'不重新传'},
  {value:0,title:'重新传送'}
]
const emit = defineEmits(['success'])
console.log('ENUMS', ENUMS.STATE);
// 引用定义
const formRef = ref()
const mode = ref('')
const visible = ref(false)
const loading = ref(false)
let title = computed(() => {
  return '修改订单信息'
})
// 表单信息
const formData = reactive({
  invoice_state:1,
  admin_pay_password:'',
  google_code:'',
  id: " ",
})

// 验证规则
const rules = ref({
  admin_pay_password: [{ required: true, message: '请输入' }],
  google_code: [{ required: true, message: '请输入' }],
  invoice_state: [{ required: true, message: '请选择' }],
});
// 打开弹框
const open = async (type = 'add', id = '') => {
  mode.value = type
  visible.value = true
  formRef.value?.resetFields()
  await initPage()
  await getParams()
  if (type == 'add') {

  } else {
    formData.id = id
  }
}

// 初始化页面数据
const initPage = async () => {
}

// 设置数据
const setFormData = async (data) => {
  for (const key in formData) {
    if (data[key] != null && data[key] != undefined) {
      formData[key] = data[key]
    }
  }
}

// 数据保存
const submit = throttle(async (done) => {
  const validate = await formRef.value?.validate()
  if (!validate) {
    loading.value = true
    try {
      let data = { ...formData }
      let result = {}
      result = await mallApi.editInfo(data)
      if (result.code === 200) {
        Message.success(result.msg || '操作成功')
        emit('success')
        done(true)
      }
      // 防止连续点击提交
      setTimeout(() => {
        loading.value = false
      }, 500)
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
