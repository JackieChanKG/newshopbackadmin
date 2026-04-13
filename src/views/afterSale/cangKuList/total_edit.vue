<template>
    <component is="a-modal" v-model:visible="visible" :width="isMobile?'100%':'1200px'" :title="title" :mask-closable="false"
      :ok-loading="loading" @cancel="close" @before-ok="submit" >
      <a-form
          ref="formRef"
          :model="formData"
          :rules="rules"
          :auto-label-width="true"
          style="margin-top:20px"
        >
          <a-form-item label="库存预警数量" field="warning_num" >
           <a-input type="number"  v-model="formData.warning_num" placeholder="请输入"></a-input>
          </a-form-item>
        </a-form>
  
  
    </component>
  </template>
  
  <script setup>
  import { ref, reactive, computed, watch, onBeforeUnmount, onMounted } from "vue";
  import { Message } from "@arco-design/web-vue";
  import SaRadio from '@cps/sa-radio/index.vue'
  import AsApi from '@/api/system/afterSale'
  import { throttle } from "lodash";
  import tool from '@/utils/tool'
  import ENUMS from '@/utils/enums'
  import { useDevice } from '@/utils/device'  
  const { isMobile } = useDevice() 
  const emit = defineEmits(["success"]);
  const visible = ref(false);
  const loading = ref(false);
  const formRef=ref()
  const spinLoading = ref(false)
  const title=ref('')
  const formData=reactive({
      id: '',
      warning_num:0
  })
  // 验证规则
  const rules = ref({
    warning_num: [{ required: true, message: "请输入" }],
  });
  
  // 打开弹框
  const mode=ref('')
const open = async (data) => {
    title.value='库存预警数量编辑'+'('+ `${data.sku} / ${data.sku_title}` +')'
    visible.value = true;
    formRef.value.resetFields();
    formData.warning_num=data.warning_num
    formData.id=data.id
    
    
  };
  const submit = throttle(async (done) => {
    const validate = await formRef.value?.validate();
    if (!validate) {
      loading.value = true;
      try {
        let data = { ...formData };
        console.log('data',data);
        let result =  await AsApi.cangku_flow_update(data);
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
  const close = () => {
    visible.value = false
  };
  defineExpose({ open });
  </script>