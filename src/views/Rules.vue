<template>
  <div class="ru-page">
    <div class="ru-navbar">
      <div class="ru-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
      <div class="ru-title">活动规则</div>
    </div>
    <div class="ru-card"></div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.ru-page { position: relative; width: 100%; min-height: 100vh; background: #fff; }

.ru-navbar { position: relative; width: 100%; height: 0; }
.ru-back { position: absolute; left: 13px; top: 12px; width: 8px; height: 14px; }
.ru-back img { width: 8px; height: 14px; }
.ru-title { position: absolute; left: calc(50% - 1px); transform: translateX(-50%); top: 10.5px; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; }

.ru-card { position: absolute; left: 15px; top: 59px; width: 360px; height: 422px; background: #f4f6fa; border-radius: 12px; }
</style>
