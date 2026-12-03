<template>
  <div class="ps-page">
    <!-- 顶部导航 -->
    <div class="ps-navbar">
      <div class="ps-back" @click="goBack"></div>
      <div class="ps-nav-title">积分商城</div>
    </div>

    <!-- 标题区 -->
    <div class="ps-header">
      <div class="ps-title">积分商城</div>
      <div class="ps-subtitle">做任务 · 赚积分 · 兑好礼</div>
    </div>

    <!-- 积分卡 -->
    <div class="ps-points-card">
      <img class="ps-logo" src="/images/shop/logo.png" />
      <div class="ps-points-info">
        <div class="ps-points-label">我的积分</div>
        <div class="ps-points-num">0</div>
      </div>
      <div class="ps-detail-btn">积分明细</div>
    </div>

    <!-- 分类入口 -->
    <div class="ps-categories">
      <div class="ps-cat" v-for="(cat, i) in categories" :key="cat.name">
        <img :src="cat.icon" />
        <div class="ps-cat-name" :class="{ active: i === 0 }">{{ cat.name }}</div>
      </div>
    </div>

    <!-- 热门兑换 -->
    <div class="ps-hot">
      <div class="ps-hot-title">热门兑换</div>
      <div class="ps-hot-loading">
        <div class="ps-spinner"></div>
        <div class="ps-loading-text">加载中</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const categories = [
  { name: '全部商品', icon: '/images/shop/points-all-goods.png' },
  { name: '数字藏品', icon: '/images/shop/points-all-collectibles.png' },
  { name: '生活家居', icon: '/images/shop/points-home-furniture.png' },
  { name: '美妆个护', icon: '/images/shop/points-beauty-care.png' },
  { name: '虚拟权益', icon: '/images/shop/points-virtual-benefits.png' }
]
</script>

<style scoped>
.ps-page {
  position: relative; width: 100%; min-height: 100vh;
  background-color: #f8f8f9; overflow: hidden;
}
.ps-navbar { position: relative; height: 44px; }
.ps-back {
  position: absolute; left: 13px; top: 15px; width: 7px; height: 13px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%;
  cursor: pointer;
}
.ps-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 17px; font-weight: 700; color: #000;
}
.ps-header { position: absolute; left: 18px; top: 58px; }
.ps-title { font-size: 21px; font-weight: 600; color: #000; line-height: 28px; }
.ps-subtitle { font-size: 13px; color: #878787; line-height: 18px; margin-top: 3px; }
.ps-points-card {
  position: absolute; left: 18px; top: 122.8px; width: 353px; height: 78px;
  background: linear-gradient(90deg, #614e2c, #3b311b, #5f4d2c);
  border-radius: 13px;
}
.ps-logo { position: absolute; left: 14px; top: 16.5px; width: 45px; height: 45px; border-radius: 50%; }
.ps-points-info { position: absolute; left: 71px; top: 17px; }
.ps-points-label { font-size: 11px; color: #a39a92; line-height: 14px; }
.ps-points-num { font-size: 24px; color: #fff; line-height: 32px; margin-top: 0; }
.ps-detail-btn {
  position: absolute; left: 263px; top: 24.5px; width: 76px; height: 29px;
  background: #d4b896; border-radius: 14px; text-align: center; line-height: 29px;
  font-size: 12px; color: #1a1614; cursor: pointer;
}
.ps-categories {
  position: absolute; left: 18px; top: 216.8px; width: 354px; height: 61px;
  display: flex; gap: 16px;
}
.ps-cat { position: relative; width: 58px; height: 61px; text-align: center; background: #fefefe; border-radius: 9px; }
.ps-cat:first-child { background: #fdf6eb; }
.ps-cat img { width: 20px; height: 16px; object-fit: contain; margin-top: 15px; }
.ps-cat-name { font-size: 8px; font-weight: 600; color: #636363; line-height: 10px; margin-top: 10px; }
.ps-cat-name.active { color: #000; }
.ps-hot { position: absolute; left: 18px; top: 290.8px; width: 354px; }
.ps-hot-title { font-size: 15px; font-weight: 600; color: #000; line-height: 20px; }
.ps-hot-loading { position: absolute; left: 0; top: 30px; width: 354px; height: 40px; }
.ps-spinner {
  position: absolute; left: 50%; top: 0; width: 16px; height: 16px; margin-left: -8px;
  border: 2px solid #d8d8d8; border-top-color: #999; border-radius: 50%;
  animation: ps-spin 0.8s linear infinite;
}
@keyframes ps-spin { to { transform: rotate(360deg); } }
.ps-loading-text {
  position: absolute; left: 0; top: 20px; width: 354px; text-align: center;
  font-size: 14px; color: #333; line-height: 20px;
}
</style>
