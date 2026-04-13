<template>
  <component is="a-modal" v-model:visible="visible" :width="isMobile?'100%':'70%'" :title="title" :mask-closable="false"
    :ok-loading="loading" @cancel="close" @before-ok="submit">
      <div>
        <a-tabs default-active-key="1">
          <a-tab-pane key="1" title="基础信息">
            <a-form
                ref="formRef"
                :model="formData"
                :rules="rules"
                :auto-label-width="true"
                style="margin-top:20px"
              >
                <a-form-item label="仓库所在地" field="area_id" >
                    <sa-select v-model="formData.area_id" :data="info.area" :fieldNames="{value:'id',label:'name'} "></sa-select>
                </a-form-item>
                <a-form-item label="仓库类型" field="type" >
                  <sa-radio v-model="formData.type" :data="[{value:1,title:'自建仓库'},{value:2,title:'云仓库'}]">  </sa-radio>
                </a-form-item>
                <a-form-item label="云仓" field="cloud_room_id" v-if="formData.type==2">
                  <sa-select v-model="formData.cloud_room_id" :data="info.cloudWarehouse" :fieldNames="{value:'id',label:'name'} "></sa-select>
                </a-form-item>
                <a-form-item label="仓库名称" field="name" >
                  <a-input  v-model="formData.name" placeholder="长度2-50位"></a-input>
                </a-form-item>
                <a-form-item label="仓库地址" field="address" >
                  <a-input  v-model="formData.address" placeholder="请输入"></a-input>
                </a-form-item>
                <a-form-item label="负责人姓名" field="true_name" >
                  <a-input  v-model="formData.true_name" placeholder="请输入"></a-input>
                </a-form-item>
                <a-form-item label="联系电话" field="mobile" >
                  <a-input  v-model="formData.mobile" placeholder="请输入"></a-input>
                </a-form-item>
                <a-form-item label="仓管登录账户" field="login_account" v-if="info.action=='create'">
                  <a-input  v-model="formData.login_account" placeholder="请输入"></a-input>
                </a-form-item>
                <a-form-item label="仓管登录密码" field="login_pwd" v-if="info.action=='create'">
                  <a-input type="password"  v-model="formData.login_pwd" placeholder="请输入"></a-input>
                </a-form-item>
                <a-form-item label="发货响应时效(小时)" field="prescription" >
                  <a-input type="number"  v-model="formData.prescription" placeholder="请输入"></a-input>
                </a-form-item>
                <a-form-item label="状态" field="state" >
                  <sa-radio v-model="formData.state" :data="[{value:0,title:'不再使用'},{value:1,title:'正常'}]">  </sa-radio>
                </a-form-item>
                <a-form-item label="代理提成比例" field="agent_reward_ratio" >
                  <div >
                    <a-input type="number"  v-model="formData.agent_reward_ratio" placeholder="请输入"></a-input>
                    <a-alert style="margin-top: 10px;">该数值未乘以100%，例如：填写的0.03，则后续直接使用0.03计算</a-alert>
                  </div>
                  
                </a-form-item>
                <a-form-item label="地区签约" field="signState" >
                  <sa-radio v-model="formData.signState" :data="[{value:0,title:'关闭(限制31条购买)'},{value:1,title:'开启(不限制购买)'}]">  </sa-radio>
                </a-form-item>
            </a-form>
          </a-tab-pane> 
          <a-tab-pane key="2" title="兑换品运费">
            <a-col>
              <a-form-item label="1-4条" field="one_four" >
                <a-input type="number"  v-model="formData.one_four" placeholder="请输入"></a-input>
              </a-form-item>
            </a-col>
            <a-col>
              <a-form-item label="5-12条" field="five_to_twelve" >
                <a-input type="number"  v-model="formData.five_to_twelve" placeholder="请输入"></a-input>
              </a-form-item>
            </a-col>
            <a-col>
              <a-form-item label="13-31条" field="thirty_one" >
                <a-input type="number"  v-model="formData.thirty_one" placeholder="请输入"></a-input>
              </a-form-item>
            </a-col>
          </a-tab-pane>
        </a-tabs>
      </div>
  </component>
</template>

<script setup>
import { ref, reactive, computed, watch, onBeforeUnmount, onMounted } from "vue";
import { Message } from "@arco-design/web-vue";
import AsApi from '@/api/system/afterSale'
import SaSelect from '@cps/sa-select/index.vue'
import SaRadio from '@cps/sa-radio/index.vue'
import { throttle } from "lodash";
import tool from '@/utils/tool'
import ENUMS from '@/utils/enums'
import { useDevice } from '@/utils/device'  
const { isMobile } = useDevice() 
const emit = defineEmits(["success"]);
const visible = ref(false);
const loading = ref(false);
const info =ref({})
let title = computed(() => {
  return "编辑"
});
const formRef=ref()
const formData=reactive({
  area_id: '',
  type: 1,
  cloud_room_id: '',
  name: '',
  address: '',
  true_name: '', 
  login_account: '',
  mobile: '',
  state:0,
  login_pwd: '',
  prescription: 24,
  agent_reward_ratio:0,
  signState: 0,
  one_four: 8,
  five_to_twelve: 16,
  thirty_one:31,
  id:'',
})
const rules = ref({
  area_id: [{ required: true, message: "请选择" }],
  type: [{ required: true, message: "请选择" }],
  cloud_room_id: [{ required: true, message: "请选择" }],
  name: [{ required: true, message: "请输入" }],
  true_name: [{ required: true, message: "请输入" }],
  login_account: [{ required: true, message: "请输入" }],
  login_pwd: [{ required: true, message: "请输入" }],
  address: [{ required: true, message: "请输入" }],
  mobile: [{ required: true, message: "请输入" }],
  prescription: [{ required: true, message: "请输入" }],
  agent_reward_ratio: [{ required: true, message: "请输入" }],
  signState: [{ required: true, message: "请选择" }],
  one_four: [{ required: true, message: "请输入" }],
  five_to_twelve: [{ required: true, message: "请输入" }],
  thirty_one: [{ required: true, message: "请输入" }],
  state: [{ required: true, message: "请选择" }],
});
const getData = async (id) => {
  const {data}=await AsApi.cangku_lis_detail(id)
  info.value = { ...data }
  setFormData(data.info)
  formData.signState = info.areaSignState || 0
  formData.one_four = data.info.exchange_freight_arr[1]|| 8
  formData.five_to_twelve = data.info.exchange_freight_arr[2]|| 16
  formData.thirty_one=data.info.exchange_freight_arr[3]||31
}
// 打开弹框
const open = async (data) => {
  visible.value = true;
  await getData(data.id)
};
const submit = throttle(async (done) => {
  const validate = await formRef.value?.validate();
  if (!validate) {
    loading.value = true;
    try {
      let form = { ...formData }
      form['exchange_freight_arr[1]'] = formData.one_four
      form['exchange_freight_arr[2]']=formData.five_to_twelve
      form['exchange_freight_arr[3]'] = formData.thirty_one
      const { data } = await AsApi.cangku_lis_update(form)
      loading.value = false
      Message.success("操作成功");
      emit("success");
      visible.value = false
      done(true);
      
    } catch {
      loading.value = false;
    }
  }
  done(false);
}, 100);
const setFormData = async (data) => {
  for (const key in formData) {
    if (data[key] != null && data[key] != undefined) {
      formData[key] = data[key];
    }
  }
};

// 关闭弹窗
const close = () => {
  visible.value = false
};
defineExpose({ open });
</script>