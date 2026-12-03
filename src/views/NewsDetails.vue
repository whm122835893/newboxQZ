<template>
  <div class="nws-page">
    <!-- 顶部导航 -->
    <div class="nws-navbar">
      <div class="nws-back" @click="goBack"><img src="/images/notice/back_btn.png" /></div>
      <div class="nws-title">潮玩有话说</div>
    </div>
    <!-- 源站本账号无新闻数据（ant_news/info 返回 data:null），主体空白，忠实还原 -->
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.nws-page { position: relative; width: 100%; min-height: 100vh; background: #fff; }

.nws-navbar { position: relative; width: 100%; height: 44px; background: #fff; }
.nws-back { position: absolute; left: 13px; top: 15px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: flex-start; z-index: 2; }
.nws-back img { width: 8px; height: 14px; }
.nws-title { position: absolute; left: 50%; transform: translateX(-50%); top: 9.5px; width: 208px; text-align: center; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; }
</style>
