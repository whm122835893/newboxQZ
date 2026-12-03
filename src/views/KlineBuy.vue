<template>
  <div class="kb-page">
    <!-- 顶部导航 -->
    <div class="kb-navbar">
      <div class="kb-back" @click="goBack"></div>
      <div class="kb-nav-title">购买</div>
      <div class="kb-switch" @click="goInfo">切换行情</div>
    </div>

    <!-- 欢迎横幅 -->
    <div class="kb-banner"><img src="/images/kline/welcome-banner.png" /></div>

    <!-- 藏品信息 -->
    <div class="kb-info-row">
      <div class="kb-info-left">
        <span class="kb-name">凤吹晚霞</span>
        <span class="kb-author">newbox</span>
      </div>
      <div class="kb-info-right">
        <span class="kb-change">-0.53%</span>
        <span class="kb-price">112.34CNY</span>
      </div>
    </div>

    <!-- Tab -->
    <div class="kb-tabs">
      <div class="kb-tab active">流通</div>
      <div class="kb-tab">相关公告</div>
      <div class="kb-tab">成交额</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const goInfo = () => router.push('/pages/kline/info')
</script>

<style scoped>
.kb-page {
  position: relative; width: 100%; min-height: 100vh;
  background-color: #000; overflow: hidden;
}
.kb-navbar { position: relative; height: 44px; background-color: #232744; }
.kb-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  opacity: 0; cursor: pointer;
}
.kb-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 17px; font-weight: 700; color: #fff;
}
.kb-switch {
  position: absolute; left: 329px; top: 13.5px; width: 48px; height: 17px;
  text-align: right; line-height: 17px; font-size: 12px; color: #fff; cursor: pointer;
}
.kb-banner {
  position: absolute; left: 16px; top: 44px; width: 358px; height: 149px;
  border-radius: 18px; overflow: hidden;
}
.kb-banner img { width: 358px; height: 149px; object-fit: fill; display: block; }
.kb-info-row {
  position: absolute; left: 16px; top: 204.5px; width: 358px; height: 29px;
  display: flex; align-items: center; justify-content: space-between;
}
.kb-info-left { display: flex; align-items: center; gap: 10px; }
.kb-name { font-size: 18px; font-weight: 600; color: #fff; }
.kb-author { font-size: 12px; color: #7a7a7a; }
.kb-info-right { display: flex; align-items: center; gap: 7px; }
.kb-change { font-size: 12px; color: #333; }
.kb-price { font-size: 20px; color: #333; }
.kb-tabs {
  position: absolute; left: 16px; top: 245.5px; width: 358px; height: 16px;
  display: flex; gap: 12px;
}
.kb-tab { font-size: 15px; color: #7a7a7a; line-height: 16px; }
.kb-tab.active { color: #fff; }
</style>
