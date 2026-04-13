<template>
    <component
      is="a-modal"
      v-model:visible="visible"
      :width="isMobile?'100%':'600px'"
      :title="title"
      :mask-closable="false"
      :ok-loading="loading"
      @cancel="close"
      @before-ok="submit"
    >
      <a-spin :loading="spinLoading" tip="权限列表加载中，请稍后···" style="margin:0 auto;width:100%;">
        <!-- 表单信息 start -->
        <a-form
          ref="formRef"
          :model="formData"
          :rules="rules"
          :auto-label-width="true"
        >
          <a-form-item label="角色名称" field="name">
            <a-input v-model="formData.name" disabled placeholder="请输入" />
          </a-form-item>
          <a-form-item label="显示字段参数" field="rule">
            <a-checkbox-group v-model="formData.rule">
                <template v-for="(itm,idx) in paramsData.list"  :key="itm.rule_id" >
                    <a-checkbox  :value="itm.rule_id">{{ itm.name||'哈哈' }}</a-checkbox>
                </template>       
            </a-checkbox-group>
          </a-form-item>
  
          <a-form-item label="操作密码" field="admin_pay_password">
            <a-input-password
              v-model="formData.admin_pay_password"
              placeholder="请输入"
            />
          </a-form-item>
          <a-form-item label="谷歌验证码" field="google_code">
            <a-input v-model="formData.google_code" placeholder="请输入" />
          </a-form-item>
        </a-form>
        <!-- 表单信息 end -->
      </a-spin>
    </component>
  </template>
  
  <script setup>
  import { ref, reactive, computed, watch } from "vue";
  import { Message } from "@arco-design/web-vue";
  import systemApi from "@/api/system/system";
  import SaTreeSlider from '@cps/sa-treeSlider/index.vue'
  import { throttle } from "lodash";
  import { useDevice } from '@/utils/device'  
  const { isMobile } = useDevice() 
  const roleTree = ref([]);
  const emit = defineEmits(["success"]);
  // 引用定义
  const formRef = ref();
  const mode = ref("");
  const visible = ref(false);
  const loading = ref(false);
  const spinLoading=ref(false)
  let title = computed(() => {
    return "字段权限"
  });
  // 表单信息
  const formData = reactive({
    name: "",
    rule:[],
    admin_pay_password: "",
    google_code: "",
    id: "",
  });
  
  // 验证规则
  const rules = ref({
    name: [{ required: true, message: "请输入" }],
    rule: [{ required: true, message: "请输入" }],
    admin_pay_password: [{ required: true, message: "请输入" }],
    google_code: [{ required: true, message: "请输入" }],
  });
  // 打开弹框
  const open = async (type = "add",data) => {
    visible.value = true;
    mode.value = type;
    formRef.value.resetFields();
    spinLoading.value = true
    formData.id = data.id
    formData.name=data.name
    await  getParams();
    spinLoading.value = false
  };

  
  // 设置数据
  const setFormData = async (data) => {
    for (const key in formData) {
      if (data[key] != null && data[key] != undefined) {
        formData[key] = data[key];
      }
    }
  };
const paramsData=ref({})
const getParams = async () => { 
    const { data } = await systemApi.get_role_params_tree({ id: formData.id })
    paramsData.value = { ...data }
    if (data.checkedId && data.checkedId.length > 0) { 
        formData.rule=data.checkedId
    }
}
  
  // 数据保存
  const submit = throttle(async (done) => {
    const validate = await formRef.value?.validate();
    if (!validate) {
      loading.value = true;
      try {
          let data = { ...formData };
        delete data.name
        console.log('data',data);
        let result = {};
        if (mode.value === "add") {
          // 添加数据
          data.id = undefined;
          result = await systemApi.update_role_params(data);
        } else {
          // 修改数据
          result = await systemApi.update_role_params(data);
        }
        if (result.code === 200) {
          Message.success("操作成功");
          emit("success");
          done(true);
        }
        // 防止连续点击提交
        setTimeout(() => {
          loading.value = false;
        }, 500);
      } catch {
        loading.value = false;
      }
    }
    done(false);
  }, 100);
  
  // 关闭弹窗
  const close = () => (visible.value = false);
  defineExpose({ open, setFormData });
  </script>
  