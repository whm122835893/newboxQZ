<template>
  <div class="cs-page">
    <!-- 顶部导航 -->
    <div class="cs-navbar">
      <div class="cs-back" @click="goBack"></div>
      <div class="cs-nav-title">认证结果</div>
    </div>

    <!-- 认证失败内容 -->
    <div class="cs-result">
      <div class="cs-title">实名认证失败</div>
      <div class="cs-desc">该身份信息认证失败，请重试</div>
    </div>

    <div class="cs-btn" @click="goRecert">重新认证</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const goRecert = () => router.push('/pages/certification/certification')
</script>

<style scoped>
.cs-page {
  position: relative; width: 100%; min-height: 100vh;
  background-color: #fff; overflow: hidden;
}
.cs-navbar { position: relative; height: 44px; }
.cs-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%;
  cursor: pointer;
}
.cs-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 17px; font-weight: 700; color: #000;
}
.cs-result { position: absolute; left: 0; top: 129px; width: 390px; }
.cs-title { text-align: center; font-size: 24px; font-weight: 500; color: #333; line-height: 35px; }
.cs-desc { text-align: center; font-size: 14px; color: #7a7a7a; line-height: 20px; margin-top: 8px; }
.cs-btn {
  position: absolute; left: 105px; top: 488px; width: 180px; height: 47px;
  background: #ff7800; border-radius: 23px; text-align: center; line-height: 47px;
  font-size: 15px; font-weight: 600; color: #fff; cursor: pointer;
}
</style>
