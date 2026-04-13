
<template>
  <div class="page max-7xl mx-auto text-center">
    <div class="bg mx-auto">
      <img src="@/assets/404.svg" />
      <div class="mt-2">啊哦，訪問的頁面被火星人劫走了...</div>
    </div>
    <div class="mt-5"><a-button type="primary" @click="$router.push({ name: 'dashboard' })">回到首頁</a-button></div>
  </div>
</template>

<style scoped lang="less">
.page {
    position: absolute; top: 50%; left: 50%; margin-top: -200px; margin-left: -195px;
}
.bg, .bg img{
   width: 390px;
}
</style>