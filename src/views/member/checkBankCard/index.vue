<template>
  <div class="ma-content-block lg:flex justify-between">
    <sa-table  ref="crudRef" :options="options" :columns="columns" :searchForm="searchForm" @resetSearch="resetSearch">
      <template #tableSearch>
        <a-col :sm="6" :xs="24">
          <a-form-item field="user" label="会员账号">
            <a-input allow-clear v-model="searchForm.user" placeholder="会员账号" @keydown.enter="refresh" />
          </a-form-item>
        </a-col>
        <a-col :sm="6" :xs="24">
          <a-form-item field="uid" label="会员UID">
            <a-input allow-clear v-model="searchForm.uid" placeholder="会员UID" @keydown.enter="refresh" />
          </a-form-item>
        </a-col>
        <a-col :sm="6" :xs="24">
          <a-form-item field="number" label="卡号">
            <a-input allow-clear v-model="searchForm.number" placeholder="请输入" @keydown.enter="refresh" />
          </a-form-item>
        </a-col>
        <a-col :sm="6" :xs="24">
          <a-form-item field="state" label="审核状态">
            <sa-select @change="selectChange($event,'state')" v-model="searchForm.state" :data="paramsData.state" :fieldNames="{value:'value',label:'title'}"></sa-select>
          </a-form-item>
        </a-col>
        <a-col :sm="8" :xs="24">
          <a-form-item field="create_time" label="申請時間">
            <a-range-picker v-model="searchForm.create_time" format="YYYY-MM-DD" :allow-clear="true"
            @change="timeChange($event,'create_time')" ></a-range-picker>
          </a-form-item>
        </a-col>

      </template>

      <template #user="{ record }">
        <div>ID: {{ record.id }}</div>
        <div>UID: {{ record.user_id }}</div>
        <div class="over_text">会员名称: {{ record.user_name }}</div>
      </template>
      <template #account="{ record }">
        <div>
            <div>账号类型: {{ record.reg_type_text }}</div>
            <div v-if="record.reg_type==2 && record.type=='card'">银行卡类型 :法人 {{ record.reg_type_text }}</div>
            <div v-else>银行卡类型: {{ record.type_text }}</div>
            <a-tooltip :content="record.true_name">
              <div>收款人中文名: {{ record.true_name }}</div>
            </a-tooltip>
            <a-tooltip :content="record.bank_name">
              <div>银行名称: {{ record.bank_name }}</div>       
            </a-tooltip>
            <a-tooltip :content="record.sub_bank_name">
              <div>支行名称: {{ record.sub_bank_name }}</div>      
            </a-tooltip>
            <a-tooltip :content="record.number">
              <div>银行账号: {{ record.number }}</div>   
            </a-tooltip>

            <a-tooltip :content="record.info.id_number" v-if="record.info && record.info.id_number" >
              <div>证件类型: {{ record.info.id_type_text }}</div>
              <div>证件号码: {{ record.info.id_number }}</div>
            </a-tooltip>

            <a-tooltip :content="record.company.fuzeren" v-if="record.company && record.company.fuzeren" >
              <div>法人证件类型: {{ record.company?.fuzeren_card_type_text }}</div>
              <div>法人姓名: {{ record.company?.fuzeren }}</div>
              <div>法人证件号码: {{ record.company?.fuzeren_card }}</div>
            </a-tooltip>
        </div>
      </template>
      <template #photo="{ record }">
        <div v-if="record.reg_type==1 && record.info && record?.info?.bank_photo">
          <a-image :src="record.info.bank_photo" style="width: 100px;height:100px;"></a-image>
        </div>
        <div v-else-if="record.reg_type==2 && record.type=='company_account' && record.company && record.company.account_photo">
          <a-image :src="record.company.account_photo" style="width: 100px;height:100px;"></a-image>
        </div>
        <div v-else>未上传</div>

        <div v-if="record?.info?.id_photo">证件正面照</div>
        <a-image v-if="record?.info?.id_photo" :src="record.info.id_photo" style="width: 100px;height:100px;"></a-image>

        <div v-if="record?.company?.fuzeren_main_photo">法人证件正面照</div>
        <a-image v-if="record?.company?.fuzeren_main_photo" :src="record?.company?.fuzeren_main_photo" style="width: 100px;height:100px;"></a-image>
      </template>
      <template #state="{ record }">
        <div class="over_text">审核状态: {{ record.state_text }}</div>
        <div v-if="record.state">
          <div class="over_text">审核备注: {{ record?.msg||'' }}</div>
          <div class="over_text">审核时间: {{ record.auth_time }}</div>
        </div>
      </template>
      <template #time="{ record }">
        <div>首次提交: {{ record.create_time }}</div>
        <div>最近更新: {{ record.update_time }}</div>
      </template>
      <template #view="{ record }">
        <div v-if="record.image">
          <a :href="record.image" target="_blank" style="color:#5c7cfa;cursor: pointer;">  签约文件</a>
        </div>
        <div v-else>
          未上传
        </div>
      </template>
      <template #operationAfterExtend="{ record }">
        <a-button  type="primary" size="mini" shape="round" @click="handleDetail('detail', record)">审核记录</a-button>
        <a-button  type="primary" size="mini" shape="round" class="yellow_color"
          v-if="record.state == 0" @click="handleDetail('check', record)">审核
        </a-button>
        <a-popconfirm v-if="record.state != 0 && record.state != -1 && record.state != -2" content="确认回退到待审核状态吗?"
            position="bottom" @ok="handleDetail('recheck', record)">
            <a-button type="primary" size="mini" class="yellow_color"  shape="round">重新审核 </a-button>
          </a-popconfirm>

      </template>
    </sa-table>
    <!-- 编辑表单 -->
    <detail-form ref="detailRef" @success="refresh" />
    <table-list ref="tableRef"></table-list>
    <a-modal v-model:visible="revisible" title="请输入谷歌验证码" @before-ok="recheck" @cancel="visible=false">
      <a-form-item label="谷歌验证码" required>
        <a-input v-model="checkInfo.google_code" placeholder="请输入" />
      </a-form-item>
    </a-modal>
  </div>
</template>

<script setup>
import { onMounted, ref, reactive, computed, watch } from 'vue'
import memberApi from '@/api/system/member'
import SaTable from '@cps/sa-table/index.vue'
import SaSelect from '@cps/sa-select/index.vue'
import { Message } from '@arco-design/web-vue'
import { throttle } from 'lodash';
import { useRouter } from 'vue-router';
import detailForm from './detail.vue'
import tool from '@/utils/tool'
import tableList from './table.vue'
defineOptions({
      name: 'checkBankCard'
}) 
const crudRef = ref()
const tableRef = ref()
const detailRef = ref()
const visible = ref(false)
const revisible = ref(false)
const searchForm = ref({
  user: '',
  uid: '',
  state: 99,
  number: '',
  create_time:[]
})
const checkInfo = ref({
  google_code: '',
  id:'',
})
const options = reactive({
  api: memberApi.member_bank_List,//表格数据接口
  operationColumnWidth: 180,//操作欄
  columnAlign: 'left',
  pageSimple: false,
  isExpand: false,//展開所有子樹
})
const selectChange = (e, field) => { 
  if (e === undefined || e === null || e === '') { 
    searchForm.value[field]=99
  }
  refresh()
}
const columns = reactive([
  { title: '会员信息', dataIndex: 'user', width: 200 },
  { title: '账户', dataIndex: 'account', width: 240 },
  { title: '照片', dataIndex: 'photo', width: 220, align: 'center' },
  { title: '审核状态', dataIndex: 'state', width: 200 },
  { title: '时间', dataIndex: 'time', width: 230 },
  { title: '资料查看', dataIndex: 'view', width: 120 },
])
// watch(() => [searchForm.value.time], ([newv_time]) => {
//   if (newv_time && newv_time.length > 0) {
//     searchForm.value.date = newv_time[0] + ' || ' + newv_time[1]
//   } else {
//     searchForm.value.date = ''
//   }
// })
const handleDetail = (type, data) => {
  if (type == 'detail') {
    tableRef.value?.open(data)
  } else if (type == 'check') {
    detailRef.value?.open('check', data)
  } else { 
    checkInfo.value.id=data.id
    revisible.value = true
  }
  
}
const timeChange = (e,type) => { 
  if (!e) { 
    searchForm.value[type]=[]
  }
  refresh()
} 
const initPage = async () => { }
const resetSearch = () => {
  searchForm.value.date = ''
}
const recheck = async(done) => { 
  if (!checkInfo.value.google_code) {
    Message.error('请输入谷歌验证码')
    done(false)
    return false
  } else { 
    const { data } = await memberApi.member_bank_List_recheck(checkInfo.value)
    Message.success('操作成功')
    revisible.value = false
    done(true)
    refresh()
  }
    
}
const refresh = async () => {
  crudRef.value?.refresh()
}
const paramsData = ref({})
// 获取角色组
const getParams = async () => {
  const { data } = await memberApi.member_bank_List_params()
  paramsData.value = { ...data }
  paramsData.value.state = tool.simpleTransformArray(data.state)
  paramsData.value.state.unshift({ title: '全部', value: 99 })
  console.log('111', paramsData.value);
}



onMounted(async () => {
  getParams()
  initPage()
  refresh()
})
</script>
<style scoped>
div {
  font-size: 12px;
  /* text-align: left; */
}
.icon {
  width: 1em;
}
</style>
