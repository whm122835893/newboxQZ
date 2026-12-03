<template>
  <div class="dl-page">
    <div class="dl-navbar">
      <div class="dl-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
      <div class="dl-title">参与人数</div>
    </div>
    <div class="dl-darkbar">
      <span>参与人数</span><span class="dl-num">0</span><span>人</span>
    </div>
    <div class="dl-invite-btn">邀请好友助力</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.dl-page { position: relative; width: 100%; min-height: 100vh; background: #f5f5f5; }

.dl-navbar { position: absolute; left: 0; top: 0; width: 100%; height: 44px; background: #fff; z-index: 1; }
.dl-back { position: absolute; left: 13px; top: 12px; width: 8px; height: 14px; }
.dl-back img { width: 8px; height: 14px; }
.dl-title { position: absolute; left: 50%; transform: translateX(-50%); top: 8px; width: 250px; height: 30px; text-align: center; font-size: 16px; font-weight: 700; color: #000; line-height: 30px; }

.dl-darkbar { position: absolute; left: 0; top: 60px; width: 390px; height: 56px; box-sizing: border-box; background: #302922; padding: 18px 0; border-radius: 20px; text-align: center; font-size: 14px; color: #666; line-height: 20px; }
.dl-num { font-weight: 700; margin: 0 6px; }

.dl-invite-btn { position: absolute; left: 7.8px; top: 767px; width: 374.4px; height: 47px; box-sizing: border-box; background: #ff7800; border-radius: 23px; color: #fff; font-size: 15px; font-weight: 600; text-align: center; line-height: 47px; padding: 0 10px; }
</style>
