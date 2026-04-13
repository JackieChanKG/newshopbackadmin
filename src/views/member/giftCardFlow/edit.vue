<template>
    <component
      is="a-modal"
      v-model:visible="visible"
      :width="isMobile?'100%':'600px'"
      :title="title"
      :mask-closable="false"
      :ok-loading="loading"
      @cancel="close"
      @before-ok="submit">
      <!-- 表单信息 start -->
      <a-form ref="formRef" :model="formData" :rules="rules" :auto-label-width="true">
        <a-form-item label="输入UID" field="user_id">
          <a-input v-model="formData.user_id" placeholder="请输入" />
        </a-form-item>
        <a-form-item label="操作" field="type">
            <sa-select v-model="formData.type" :data="[{title:'增加',value:1},{title:'減少',value:2}]"></sa-select>
        </a-form-item>
        <a-form-item label="数量" field="num">
          <a-input-number mode="button" v-model="formData.num" :placeholder="mode=='add'?'请输入':'不修改请不要填写'" />
        </a-form-item>
        <a-form-item label="类型" field="type2">
            <sa-select v-model="formData.type2" :data="paramsData.type"></sa-select>
        </a-form-item>
        <a-form-item label="备注" field="message">
          <a-input v-model="formData.message" :placeholder="mode=='add'?'请输入':'不修改请不要填写'" />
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
  import { ref, reactive, computed,watch } from 'vue'
  import { Message } from '@arco-design/web-vue'
  import memberApi from '@/api/system/member'
  import SaSelect from '@cps/sa-select/index.vue'
  import ENUMS  from '@/utils/enums'
  import {throttle} from  'lodash'
  import tool from '@/utils/tool'
  import { useDevice } from '@/utils/device'  
  const { isMobile } = useDevice() 
  const paramsData=ref({})
  const getParams =async()=>{
    const { data } = await memberApi.memeber_gift_add_config()
    paramsData.value = { ...data }
    paramsData.value.type = tool.simpleTransformArray(data.type)
    console.log('222',paramsData.value);
  }
  const emit = defineEmits(['success'])
  console.log('ENUMS',ENUMS.STATE);
  // 引用定义
  const formRef = ref()
  const mode = ref('')
  const visible = ref(false)
  const loading = ref(false)
  let title = computed(() => {
    return '操作'
  })
  
  // 表单信息
  const formData = reactive({
    user_id:'',
    area:0,
    type:1,
    num:0,
    message:'',
    admin_pay_password:'',
    google_code:'',
    id: '',
    type2:'',
  })
  
  // 验证规则
  const rules = ref({
    type2: [{ required: true, message: '请选择' }],
    type: [{ required: true, message: '请选择' }],
    user_id: [{ required: true, message: '请输入' }],
    num: [{ required: true, message: '请输入' }],
    admin_pay_password: [{ required: true, message: '请输入' }],
    google_code: [{ required: true, message: '请输入' }],
  });
  // 打开弹框
  const open = async (type = 'add') => {
    mode.value = type
    visible.value = true
    formRef.value.resetFields()
    await initPage()
    await getParams()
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
      try{
        let data = { ...formData }
      let result = {}
      if (mode.value === 'add') {
        // 添加数据
        data.id = undefined
        result = await memberApi.addGiftcard(data)
      } else {
        // 修改数据
        // result = await systemApi.updateUser(data) 
      }
      if (result.code === 200) {
        Message.success('操作成功')
        emit('success')
        done(true)
      }
      // 防止连续点击提交
      setTimeout(() => {
        loading.value = false
      }, 500)
      }catch{
        loading.value = false
      }
    }
    done(false)
  },100)
  
  // 关闭弹窗
  const close = () => (visible.value = false)
  
  defineExpose({ open, setFormData })
  </script>
  