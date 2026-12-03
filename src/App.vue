<template>
  <div class="app-root" :style="{ '--scale': scale }">
    <div class="phone-frame">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// 移动端按视口宽度整体等比缩放 390px 设计稿，铺满屏幕、消除两侧白边；
// 桌面宽屏保持 390px 居中模拟手机预览。
const scale = ref(1)
function updateScale() {
  const w = window.innerWidth || document.documentElement.clientWidth
  scale.value = w > 600 ? 1 : w / 390
}
onMounted(() => {
  updateScale()
  window.addEventListener('resize', updateScale)
  window.addEventListener('orientationchange', updateScale)
})
onUnmounted(() => {
  window.removeEventListener('resize', updateScale)
  window.removeEventListener('orientationchange', updateScale)
})
</script>

<style scoped>
.app-root {
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
}
.phone-frame {
  width: 390px;
  min-height: calc(100vh / var(--scale, 1));
  zoom: var(--scale, 1);
  background: #f7f7f7;
  position: relative;
  overflow: hidden;
}
</style>
