<template>
  <a-layout-sider
    class="layout-classic-sider h-full flex flex-col hidden lg:block"
    :style="`width: ${appStore.menuCollapse ? '48px' : appStore.menuWidth + 'px'};`"
  >
    <div class="flex justify-center logo"  @click="goDashboard">
      <!-- <a-avatar class="mt-1" :size="40"><img :src="`${$url}logo.png`" class="bg-white" /></a-avatar> -->
      <img style="height: 40px;width: 40px;margin-top: 5px;" :src="`${$url}logo.png`" class="bg-white" />
      <span class="ml-2 text-xl mt-2.5" v-if="! appStore.menuCollapse">{{ $title }}</span>
    </div>
    <ma-menu
      ref="MaMenuRef"
      height="calc(100% - 51px)"
      :class="`${appStore.menuCollapse ? 'ml-1.5' : ''};`"
    />
  </a-layout-sider>
</template>

<script setup>
  import { ref, onMounted } from 'vue'
  import { useAppStore, useUserStore } from '@/store'
  import { useRouter } from 'vue-router'
  import MaMenu from '../ma-menu.vue'
  const router = useRouter()
  const MaMenuRef = ref(null)
  const userStore = useUserStore()
  const appStore = useAppStore()
  const goDashboard=()=>{
    router.push({name:'dashboard'})
  }
  onMounted(() => {
    setTimeout(_ => {
      MaMenuRef.value.menus = userStore.routers
    }, 50)
  })
</script>

<style>
.logo { height: 51px; border-bottom: 1px solid var(--color-border-1);cursor: pointer; }
</style>
