<template>
  <div class="dashboard">
    <st-welcome  class="div_1" />
  </div>
</template>

<script setup>
import {onMounted, ref} from 'vue'
import StWelcome from './components/st-welcome.vue'
import packageJson from '../../../../package.json'
const modal=ref({
  visible:false,
  content:''
})
const height=ref()
const getHeight=()=>{
  let dashboard_h =document.querySelector('.dashboard').offsetHeight
  let welocome_h =document.querySelector('.div_1').offsetHeight
  let count_h =document.querySelector('.div_3').offsetHeight
  height.value= dashboard_h - welocome_h  - count_h
}

onMounted(()=>{
  // showNotice()
  // getHeight()
})
</script>
<style lang="less">
 .dashboard{
  width: 100%;
  height: 88vh;
 }
</style>
