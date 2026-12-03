<template>
  <div class="hl-page">
    <!-- 顶部导航 -->
    <div class="hl-navbar">
      <div class="hl-back" @click="goBack"></div>
      <div class="hl-nav-title">热门榜</div>
    </div>

    <!-- 空状态 -->
    <div class="hl-empty"><img src="/images/common/common-empty.png" /></div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.hl-page {
  position: relative; width: 100%; min-height: 100vh;
  background-color: #000;
  overflow: hidden;
}
.hl-navbar { position: relative; height: 44px; }
.hl-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_back_white.png') no-repeat center / 100% 100%;
  cursor: pointer;
}
.hl-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 16px; font-weight: 700; color: #efe1bb;
}
.hl-empty {
  position: absolute; left: 146.5px; top: 132.5px; width: 97px; height: 96px;
}
.hl-empty img { width: 97px; height: 96px; object-fit: contain; }
</style>
