<template>
  <div class="flex justify-between">
    <div class="ma-content-block rounded-sm flex justify-between w-full p-3" >
      <div class="pl-0 flex inline-block">
        <a-avatar :size="75" class="hidden lg:inline-block">
          <img src="/avatar.jpg" />
        </a-avatar>
        <div class="pl-3 mt-2">
          <div class="content-block-title">{{ userStore?.user?.name || userStore?.user?.true_name }}欢迎回来</div>
          <div class="leading-5 mt-2">
            欢迎使用卫康后台管理系统。
          </div>
        </div>
      </div>
      <div class="datetime ml-5 hidden md:block" >
        <h2 class="text-3xl text-center">{{ time }}</h2>
        <p class="text-base">{{ day }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/store'
import  comApi  from  '@/api/common'
import dayjs from 'dayjs'

const userStore = useUserStore()
const visible = ref(false)

const time = ref(null)
const day = ref(null)
const tipInfo =ref({})
const getTips=async()=>{
  // const {data} =await comApi.queryHome()
  // tipInfo.value=data

}
onMounted(() => {
  getTips()
  showTime()
  setInterval(() => showTime(), 1000)
})

const showTime = () => {
  time.value = dayjs().format('HH:mm:ss')
  day.value = dayjs().format('YYYY年MM月DD日')
}

const donate = () => (visible.value = true)
</script>

<style scoped>
.datetime {
  background: rgb(var(--primary-6));
  color: #fff;
  width: 160px;
  text-align: center;
  border-radius: 3px;
  padding: 5px 10px;
}
</style>
