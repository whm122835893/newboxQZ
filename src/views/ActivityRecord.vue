<template>
  <div class="ar-page">
    <!-- 顶部导航 -->
    <div class="ar-navbar">
      <div class="ar-back" @click="goBack"></div>
      <div class="ar-nav-title">中签记录</div>
    </div>

    <!-- 空状态 -->
    <div class="ar-empty">
      <img src="/images/common/common-empty.png" />
      <div class="ar-empty-text">暂无内容</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.ar-page { position: relative; width: 100%; min-height: 100vh; background: #fff; overflow: hidden; }
.ar-navbar { position: relative; height: 44px; }
.ar-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%;
  cursor: pointer;
}
.ar-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 17px; font-weight: 700; color: #000;
}
.ar-empty { position: relative; }
.ar-empty img {
  position: absolute; left: 146px; top: 284px; width: 97px; height: 96px; object-fit: contain;
}
.ar-empty-text {
  position: absolute; left: 169px; top: 380px; width: 52px;
  text-align: center; font-size: 13px; color: #999; line-height: 19px;
}
</style>
