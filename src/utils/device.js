// src/composables/useDevice.ts
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isMobile = ref(false)

const updateIsMobile = () => {
  isMobile.value = window.innerWidth < 576
}

/**
 * 在組件中使用監聽視窗尺寸的 composable
 * @returns { isMobile }
 */
export function useDevice() {
  onMounted(() => {
    updateIsMobile()
    window.addEventListener('resize', updateIsMobile)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', updateIsMobile)
  })

  return {
    isMobile
  }
}
