<template>
  <component
    is="a-modal"
    v-model:visible="visible"
   :width="isMobile?'100%':600"
    :title="title"
    :mask-closable="false"
    :ok-loading="loading"
    @cancel="close"
    @before-ok="submit">
    <!-- 表单信息 start -->
    <a-form ref="formRef" :model="formData" :rules="rules" :auto-label-width="true">
      <a-form-item label="轮播图名称" field="name">
        <a-input v-model="formData.name" placeholder="请输入" />
      </a-form-item>
      <a-form-item label="轮播图类型" field="type">
        <sa-select :disabledKey="['text']" v-model="formData.type" :data="paramsData" placeholder="请选择"></sa-select>
      </a-form-item>
      <a-form-item label="提示信息" field="tips" >
        <a-input v-model="formData.tips"  placeholder="请输入" />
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
import swiperApi from '@/api/message/swiper'
import SaSelect from '@cps/sa-select/index.vue'
import ENUMS  from '@/utils/enums'
import tool from '@/utils/tool';
import { throttle } from 'lodash'
import { useDevice } from '@/utils/device'  
const { isMobile } = useDevice() 
const paramsData =ref([])
const getParams =async()=>{
const {data} =await swiperApi.addSwiperParams()
paramsData.value =tool.simpleTransformArray(data.type)
console.log(1,paramsData.value);
}
const emit = defineEmits(['success'])
// 引用定义
const formRef = ref()
const mode = ref('')
const visible = ref(false)
const loading = ref(false)
const roleData = ref([])

let title = computed(() => {
  return (mode.value == 'add' ? '新增轮播图' : '编辑轮播图')
})
// 表单信息
const formData = reactive({
  name:'',
  type:'image',
  tips:'',
  admin_pay_password:'',
  google_code:'',
  id:''
})

// 验证规则
const rules = ref({
  name: [{ required: true, message: '请输入' }],
  type: [{ required: true, message: '请选择' }],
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
  if(type=='add'){
    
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
    try{
      let data = { ...formData }
    let result = {}
    if (mode.value === 'add') {
      // 添加数据
      data.id = undefined
      result = await swiperApi.addSwiper(data)
    } else {
      // 修改数据
      result = await swiperApi.updateSwiper(data)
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
