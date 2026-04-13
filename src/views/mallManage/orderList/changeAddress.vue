<template>
    <component is="a-modal" v-model:visible="visible" :width="isMobile?'100%':'1000px'" :title="title" :mask-closable="false"
      :ok-loading="loading" @cancel="close" @before-ok="submit">
      <!-- 表单信息 start -->
      <a-form ref="formRef" :model="formData" :rules="rules" :auto-label-width="true" style="min-height: 30vh;">
        <a-spin :loading="loading" tip="数据加载中···">
        <div >
            <a-form-item label="姓名" field="name">
              <a-input v-model="formData.name" placeholder="请输入" style="width:80%" />
            </a-form-item>
            <a-form-item label="电话" field="mobile">
              <a-input v-model="formData.mobile" placeholder="请输入" style="width:80%" />
            </a-form-item>
            <a-form-item label="邮编" field="postcode">
              <a-input v-model="formData.postcode" placeholder="请输入"  style="width:80%"  />
            </a-form-item>
            <a-form-item label="省份" field="province">
                <a-select v-model="formData.province" placeholder="请选择"  @change="ProvinceChange($event)" style="width:80%">
                  <a-option v-for="item in paramsData.city" :key="item.id" :label="item.name" :value="item.name"></a-option>
                </a-select>
              </a-form-item>
              <a-form-item label="地市" field="city" >
                <a-select v-model="formData.city" placeholder="请先地市"  @change="cityChange($event)" style="width:80%" >
                  <a-option v-for="item in city" :key="item.id" :label="item.name" :value="item.name"></a-option>
                </a-select>
              </a-form-item>
              <a-form-item label="区县" field="district" >
                <a-select v-model="formData.district" placeholder="请选择区县"  style="width:80%" @change="districtChange($event)">
                  <a-option v-for="item in district" :key="item.id" :label="item.name" :value="item.name"></a-option>
                </a-select>
              </a-form-item>
            <a-form-item label="详细地址" field="address">
              <a-input v-model="formData.address" placeholder="请输入" style="width:80%" />
            </a-form-item>
            <a-form-item label="操作密码" field="admin_pay_password">
                <a-input v-model="formData.admin_pay_password" type="password" show-password placeholder="请输入" style="width:80%"></a-input>
            </a-form-item>
            <a-form-item label="谷歌验证码" field="google_code">
                <a-input v-model="formData.google_code" placeholder="请输入" style="width:80%"></a-input>
            </a-form-item>
        </div>
    </a-spin>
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
  const city=ref([])
  const district=ref([])
  // 获取角色组列表
  const getParams = async () => {
    const { data } =await mallApi.addressParams(formData.id)
    paramsData.value = { ...data }
    if (data.address?.city) { 
      paramsData.value?.city.forEach(item => {
        if(item.name==data.address?.province ){
            city.value=item.child
        }
    }) 
    }
    if (data.address?.district) { 
      city.value?.forEach(item=>{
        if(item.name==data.address?.city ){
            district.value=item.child
        }
    }) 
    }
  }
  const emit = defineEmits(['success'])
  // 引用定义
  const formRef = ref()
  const mode = ref('')
  const visible = ref(false)
  const loading = ref(false)
  const province=ref([])
  let title = computed(() => {
    return '修改收货地址'
  })
  // 表单信息
  const formData = reactive({  
    name:'',
    mobile:'',
    province:'',
    city: '',
    postcode:'',
    district:'',
    address:'',
    admin_pay_password:'',
    google_code:'',
    id: "",
  })
  
  // 验证规则
  const rules = ref({
        name: [{ required: true, message: '请输入' }],
        mobile: [{ required: true, message: '请输入' }],
        province: [{ required: true, message: '请选择' }],
        address: [{ required: true, message: '请输入' }],
        admin_pay_password: [{ required: true, message: '请输入' }],
        google_code: [{ required: true, message: '请输入' }],
        postcode: [{ required: true, message: '请输入' }],
        city: [{ required: true, message: '请选择' }],
        district: [{ required: true, message: '请选择' }],
  });
  // 打开弹框
  const open = async (type = '', data) => {
    loading.value=true
    formRef.value?.resetFields()
    mode.value = type
    visible.value = true
    setFormData(data?.address)
    formData.id = data.id
    await getParams()
    loading.value=false 
  }
  const ProvinceChange = (e) => {
    formData.city = ''
    city.value = []
    formData.district = ''
    district.value=[]
    paramsData.value?.city.forEach(item=>{
        if(item.name==e ){
            city.value=item.child
        }
    })      
  }
  const cityChange = (e) => {
    formData.district = ''
    district.value=[]      
    city.value?.forEach(item=>{
        if(item.name==e ){
            district.value=item.child
        }
    })      
  }
  // 设置数据
  const setFormData = async (data) => {
    console.log('23232', data);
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
        let result = await mallApi.editAddress(data)
        
        if (result.code === 200) {
          Message.success(result.msg||'操作成功')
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
  