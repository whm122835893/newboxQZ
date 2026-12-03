<template>
  <div class="wallet-page">
    <!-- 头部 -->
    <div class="w-header">
      <div class="w-back" @click="goBack"></div>
      <div class="w-title">我的钱包</div>
    </div>

    <!-- 小标题 -->
    <div class="w-subtitle">我的钱包</div>

    <!-- 钱包卡片 -->
    <div class="w-card" @click="openWallet">
      <img class="w-card-icon" src="/images/wallet/wallet-card-thumb.png" alt="" />
      <span class="w-card-name">钱包A</span>
      <span class="w-card-slogan">安全便捷，交易更高效</span>
      <span class="w-card-open">立即开通 <i class="w-card-arrow"></i></span>
    </div>

    <!-- 底部提示 -->
    <div class="w-tip">* 所有资金均由第三方持牌支付机构进行支付、清算</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const openWallet = () => {}
</script>

<style scoped>
.wallet-page { min-height:100vh; background:#fff; padding-top:56px; }
.w-header { position:relative; height:0; }
.w-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.w-title {
  position:absolute; left:0; right:0; top:-41.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}

.w-subtitle {
  position:absolute; left:12px; top:87px;
  font-size:15px; font-weight:400; line-height:16px; color:#4a4a4a;
}

.w-card {
  position:absolute; left:12px; top:104.8px;
  width:366px; height:62px;
  background:#f5f5f5; border-radius:12px;
  box-sizing:border-box;
}
.w-card-icon {
  position:absolute; left:16px; top:12.3px;
  width:37px; height:37px; object-fit:contain;
}
.w-card-name {
  position:absolute; left:63px; top:23.8px;
  font-size:15px; font-weight:700; line-height:16px; color:#1a1a1a;
}
.w-card-slogan {
  position:absolute; left:109.8px; top:24.6px;
  font-size:12px; font-weight:400; line-height:14px; color:#9a9a9a;
}
.w-card-open {
  position:absolute; right:12px; top:24.8px;
  font-size:12px; font-weight:400; line-height:14px; color:#333;
  display:flex; align-items:center; gap:4px;
}
.w-card-arrow {
  display:inline-block; width:6px; height:11px;
  background:url('/images/setting/arrow-right-black.png') no-repeat center/contain;
}

.w-tip {
  position:absolute; left:12px; top:185.8px;
  font-size:15px; font-weight:400; line-height:16px; color:#b3b3b3;
}
</style>
