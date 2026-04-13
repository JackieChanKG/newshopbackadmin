<template>
  <a-layout-content class="work-area customer-scrollbar relative">
    <div class="h-full" :class="{ 'p-3': $route.path.indexOf('maIframe') === -1 }">
      <a-watermark :content="appStore.waterMark ? [appStore.waterContent, dayjs().format('YYYY-MM-DD')] : ''" v-bind="form" :alpha=".8" >
        <router-view v-slot="{ Component }">
          <transition :name="appStore.animation" mode="out-in">
            <keep-alive :include="keepStore.keepAlives">
              <component :is="Component" :key="$route.fullPath" v-if="keepStore.show" />
            </keep-alive>
          </transition>
        </router-view>
      </a-watermark>
      <iframe-view />
    </div>
  </a-layout-content>
</template>

<script setup>
  import { useAppStore, useKeepAliveStore } from '@/store'
  import IframeView from './components/iframe-view.vue'
  import dayjs from 'dayjs';
import { reactive } from 'vue';

  const appStore = useAppStore()
  const keepStore = useKeepAliveStore()
  const form=reactive({
    font: { fontSize: 14 },
  })
</script>