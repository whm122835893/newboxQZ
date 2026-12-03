<template>
  <div class="vip-page">
    <!-- 头部 -->
    <div class="vip-header">
      <div class="vip-back" @click="goBack"></div>
      <div class="vip-title">会员中心</div>
    </div>

    <!-- 主卡片 -->
    <div class="vip-card">
      <div class="vip-card-desc">开通会员可享受<span class="vip-num">8</span>种专属权益</div>
      <div class="vip-card-bottom">
        <span class="vip-price-label">当前开通会员价</span>
        <span class="vip-price">10元/月</span>
        <div class="vip-open-btn" @click="openVip">立即开通</div>
      </div>
    </div>

    <!-- 分割标题 -->
    <div class="vip-divider">
      <span class="vip-divider-line"></span>
      <span class="vip-divider-text">您可享受以下专属权益</span>
      <span class="vip-divider-line"></span>
    </div>

    <!-- 权益外框 -->
    <div class="vip-benefits">
      <div class="vip-benefit" v-for="(b,i) in benefits" :key="b.title">
        <img class="vip-benefit-icon" :src="b.icon" alt="" />
        <div class="vip-benefit-text">
          <div class="vip-benefit-title">{{ b.title }}</div>
          <div class="vip-benefit-desc">{{ b.desc }}</div>
        </div>
      </div>
      <div class="vip-more">更多权益，等待解锁...</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const openVip = () => { /* mock：开通会员 */ }
const benefits = [
  { icon:'/images/vip/vip-collectible.png', title:'专属藏品', desc:'开通会员可享不定时专属藏品空投' },
  { icon:'/images/vip/vip-purchase.png', title:'优先购买', desc:'开通会员可享藏品有限购资格权益' },
  { icon:'/images/vip/vip-rights.png', title:'专属权益', desc:'开通会员可享市场藏品批量购买权益' },
  { icon:'/images/vip/vip-service.png', title:'专属客服', desc:'开通会员可享专属客服1对1解答' },
]
</script>

<style scoped>
.vip-page { min-height:100vh; background:#000; }
.vip-header { position:relative; height:44px; }
.vip-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/vip/back_white.png') no-repeat center/contain;
}
.vip-title {
  position:absolute; left:0; right:0; top:14.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#fff;
}

.vip-card {
  position:relative; margin:27px 14.5px 0;
  width:361px; height:170px; border-radius:12px;
  background:url('/images/vip/card-bg.png') no-repeat center/100% 100%;
}
.vip-card-desc {
  position:absolute; left:14px; top:67px;
  font-size:10px; font-weight:300; line-height:14px; color:#adadad;
}
.vip-num { font-size:13px; font-weight:400; color:#fff; }
.vip-card-bottom {
  position:absolute; left:14px; right:14px; bottom:22px;
  display:flex; align-items:center;
}
.vip-price-label { font-size:15px; font-weight:400; color:#b8ae9e; }
.vip-price { font-size:12px; color:#ffeda7; margin-left:6px; }
.vip-open-btn {
  position:absolute; right:0; top:50%; transform:translateY(-50%);
  width:78px; height:27px; border-radius:14px;
  display:flex; align-items:center; justify-content:center;
  background:linear-gradient(135deg,#f5dc9a,#e8c071);
  font-size:12px; color:#2b1c08;
}

.vip-divider {
  display:flex; align-items:center; justify-content:center; gap:10px;
  margin:32px 0 0;
}
.vip-divider-line { width:38px; height:1px; background:linear-gradient(90deg,transparent,#7d6a4f); }
.vip-divider-line:last-child { background:linear-gradient(90deg,#7d6a4f,transparent); }
.vip-divider-text { font-size:12px; color:#9b8965; }

.vip-benefits {
  position:relative; margin:28px 15.5px 0;
  width:359px; height:418px; border-radius:23px;
  padding:28px 15px 0;
  box-sizing:border-box;
  background:linear-gradient(#1a1a1a,#121212) padding-box,
             linear-gradient(135deg,#e8c071,#7d6a4f,#e8c071) border-box;
  border:1px solid transparent;
}
.vip-benefit {
  position:relative; height:68px; margin-bottom:12px;
  display:flex; align-items:center;
  padding:0 12px; border-radius:12px;
  background:#262626;
}
.vip-benefit-icon { width:45px; height:45px; flex-shrink:0; }
.vip-benefit-text { margin-left:12px; }
.vip-benefit-title { font-size:13px; font-weight:600; color:#f6f7f6; line-height:18px; }
.vip-benefit-desc { font-size:8px; color:#6b6c6a; margin-top:2px; }
.vip-more { text-align:center; font-size:10px; color:#9c8965; margin-top:8px; }
</style>
