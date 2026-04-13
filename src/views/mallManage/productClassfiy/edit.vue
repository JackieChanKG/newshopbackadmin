<template>
  <component is="a-modal" v-model:visible="visible" :width="isMobile?'100%':'70%'" :title="title" :mask-closable="false"
    :ok-loading="loading" @cancel="close" @before-ok="submit">
    <!-- 表单信息 start -->
    <a-form ref="formRef" :model="formData" :rules="rules" :auto-label-width="true">
      <a-form-item field="parent_id" label="分类">
        <a-select :fieldNames="{ value: 'id', label: 'name' }" v-model="formData.parent_id" placeholder="请选择"
          :allow-clear="true">
          <a-option v-for="(item, index) of paramsData.cate" :value="item.id" :label="item.name" />
        </a-select>
      </a-form-item>
      <a-form-item label="简体中文名称" field="name">
        <a-input v-model="formData.name" placeholder="请输入" />
      </a-form-item>

      <a-form-item label="排序" field="sort">
        <a-input-number mode="button" v-model="formData.sort" placeholder="请输入" />
      </a-form-item>
      <a-form-item label="状态" field="state">
        <sa-radio :data="ENUMS.STATE" v-model="formData.state" placeholder="请选择"></sa-radio>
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
import { ref, reactive, computed, watch, nextTick } from 'vue'
import { Message } from '@arco-design/web-vue'
import mallApi from '@/api/system/mall'
import SaRadio from '@cps/sa-radio/index.vue'
import ENUMS from '@/utils/enums'
import tool from '@/utils/tool';
import { useDevice } from '@/utils/device'  
const { isMobile } = useDevice() 
import { throttle } from 'lodash'
const paramsData = ref([])
const getParams = async (id) => {
  const { data } = await mallApi.addCateParams()
  paramsData.value = { ...data }
  paramsData.value.cate.unshift({ id: 0, name: '顶级分类' })
  // paramsData.value.area = tool.simpleTransformArray(data.area)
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
  parent_id: 0,
  state: 1,
  sort: 0,
  name: '',
  id: '',
  admin_pay_password: '',
  google_code: '',
})
// 验证规则
const rules = ref({
  google_code: [{ required: true, message: '请输入' }],
  state: [{ required: true, message: '请选择' }],
  parent_id: [{ required: true, message: '请选择' }],
  name: [{ required: true, message: '请输入' }],
  admin_pay_password: [{ required: true, message: '请输入' }],
  sort: [{ required: true, message: '请输入' }],
});
// 打开弹框
const open = async (type = 'add', id = '') => {
  mode.value = type
  visible.value = true
  formRef.value.resetFields()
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
  console.log('111', formData);
}

// 数据保存
const submit = throttle(async (done) => {
  console.log('111', formData);
  const validate = await formRef.value?.validate()
  if (!validate) {
    loading.value = true
    try {
      let data = { ...formData }
      let result = {}
      if (mode.value === 'add') {
        // 添加数据
        data.id = ''
        result = await mallApi.addCate(data)
      } else {
        // 修改数据
        result = await mallApi.updateCate(data)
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
