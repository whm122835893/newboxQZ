<template>
  <div class="gr-page">
    <!-- 顶部导航 -->
    <div class="gr-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
    <div class="gr-title">赠送记录</div>

    <!-- 列表顶部占位条（源站真实状态：一条浅灰骨架条） -->
    <div class="gr-placeholder"></div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.gr-page { position: relative; width: 100%; min-height: 100vh; background: #fff; }

.gr-back { position: absolute; left: 13px; top: 15px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; z-index: 2; }
.gr-back img { width: 8px; height: 14px; }
.gr-title { position: absolute; left: 50%; transform: translateX(-50%); top: 10px; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; z-index: 2; }

.gr-placeholder { position: absolute; left: 16px; top: 44px; width: 358px; height: 24px; background: #f4f6fa; border-radius: 8px; }
</style>
