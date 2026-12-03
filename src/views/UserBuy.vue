<template>
  <div class="ub-page">
    <div class="ub-navbar">
      <div class="ub-back" @click="goBack"><img src="/images/notice/back_white.png" /></div>
      <div class="ub-title">Ta的动态</div>
    </div>

    <div class="ub-empty">
      <img src="/images/consign/common-empty.png" />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.ub-page { position: relative; width: 100%; min-height: 100vh; background: #0a0908; }

.ub-navbar { position: absolute; left: 0; top: 0; width: 100%; height: 44px; background: #0a0908; }
.ub-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; }
.ub-back img { width: 8px; height: 14px; }
.ub-title { position: absolute; left: 50%; transform: translateX(-50%); top: 11px; width: 208px; text-align: center; font-size: 16px; font-weight: 700; color: #f0e2b8; line-height: 22px; white-space: nowrap; }

.ub-empty { position: absolute; left: 0; top: 132.5px; width: 390px; display: flex; flex-direction: column; align-items: center; }
.ub-empty img { width: 97px; height: 96px; }
</style>
