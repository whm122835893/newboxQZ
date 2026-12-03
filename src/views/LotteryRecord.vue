<template>
  <div class="lr-page">
    <!-- 顶部导航 -->
    <div class="lr-navbar">
      <div class="lr-back" @click="goBack"></div>
      <div class="lr-nav-title">抽奖记录</div>
    </div>

    <!-- 记录卡片 -->
    <div class="lr-list">
      <div class="lr-empty"><img src="/images/common/common-empty.png" /></div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.lr-page {
  position: relative; width: 100%; min-height: 100vh;
  background-color: #121212;
  background-image: url('/images/lottery/lottery-bg.png');
  background-size: 100% auto; background-repeat: no-repeat; background-position: top center;
  overflow: hidden;
}
.lr-navbar { position: relative; height: 44px; }
.lr-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_back_white.png') no-repeat center / 100% 100%;
  cursor: pointer;
}
.lr-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 16px; font-weight: 700; color: #fff;
}
.lr-list {
  position: relative; margin: 12px 18px 0; width: 354px; height: 506px;
  background: #19191a; border-radius: 13px;
}
.lr-empty {
  position: absolute; left: 50%; top: 90px; transform: translateX(-50%);
  width: 97px; height: 96px;
}
.lr-empty img { width: 97px; height: 96px; object-fit: contain; }
</style>
