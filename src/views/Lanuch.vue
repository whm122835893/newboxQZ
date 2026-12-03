<template>
  <div class="launch-wrap">
    <Index />
    <div class="launch-countdown"><span> 1s </span></div>
  </div>
</template>

<script setup>
import Index from './Index.vue'
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
let timer = null
onMounted(() => {
  timer = setTimeout(() => {
    router.replace('/pages/index/index')
  }, 1000)
})
onUnmounted(() => {
  if (timer) clearTimeout(timer)
})
</script>

<style scoped>
.launch-wrap {
  position: relative;
  width: 100%;
  min-height: 100vh;
}
.launch-countdown {
  position: absolute;
  top: 36px;
  right: 16px;
  z-index: 100;
  min-width: 45px;
  height: 29px;
  padding: 0 10px;
  border-radius: 14px;
  background-color: rgba(0, 0, 0, 0.35);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
}
.launch-countdown span {
  font-size: 12px;
  color: #fff;
  line-height: 1;
  font-family: 'MiSans-Medium', sans-serif;
}
</style>
