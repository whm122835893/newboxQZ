<template>
  <div class="cert-page">
    <!-- 顶部导航 -->
    <div class="cert-navbar">
      <div class="cert-back" @click="goBack"></div>
      <div class="cert-nav-title">实名认证</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.cert-page {
  position: relative; width: 100%; min-height: 100vh;
  background-color: #f8f9fb;
  background-image: url('/images/certification/certification-bg.png');
  background-size: 100% auto; background-repeat: no-repeat; background-position: top center;
  overflow: hidden;
}
.cert-navbar { position: relative; height: 44px; }
.cert-back {
  position: absolute; left: 24px; top: 16px; width: 7px; height: 13px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%;
  cursor: pointer;
}
.cert-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 17px; font-weight: 700; color: #000;
}
</style>
