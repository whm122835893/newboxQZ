<template>
  <div class="dr-page">
    <div class="dr-navbar">
      <div class="dr-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
      <div class="dr-title">中签结果</div>
    </div>
    <div class="dr-loading">
      <div class="dr-spinner"></div>
      <div class="dr-loading-text">加载中...</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.dr-page { position: relative; width: 100%; min-height: 100vh; background: #f5f5f5; }

.dr-navbar { position: absolute; left: 0; top: 0; width: 100%; height: 44px; background: #fff; z-index: 1; }
.dr-back { position: absolute; left: 13px; top: 12px; width: 8px; height: 14px; }
.dr-back img { width: 8px; height: 14px; }
.dr-title { position: absolute; left: 50%; transform: translateX(-50%); top: 7px; width: 250px; height: 30px; text-align: center; font-size: 16px; font-weight: 700; color: #000; line-height: 30px; }

.dr-loading { position: absolute; left: 0; top: 365px; width: 100%; display: flex; flex-direction: column; align-items: center; }
.dr-spinner { width: 25px; height: 25px; box-sizing: border-box; border: 2px solid #f4f4f4; border-top-color: #c8c8c8; border-radius: 100px; animation: dr-spin 1.2s ease-in-out infinite; }
@keyframes dr-spin { to { transform: rotate(360deg); } }
.dr-loading-text { margin-top: 7px; font-size: 12px; color: #c8c8c8; line-height: 17px; }
</style>
