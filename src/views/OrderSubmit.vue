<template>
  <div class="os-page">
    <!-- 顶部导航 -->
    <div class="os-navbar">
      <div class="os-back" @click="goBack"></div>
      <div class="os-title">确认订单</div>
    </div>

    <!-- 顶部提示条 -->
    <div class="os-tip"></div>

    <!-- 订单信息卡 -->
    <div class="os-info-card">
      <div class="os-row">
        <span class="os-label">创作者:</span>
        <span class="os-value">NewBox</span>
      </div>
      <div class="os-row os-row-chain">
        <span class="os-label">区块链地址:</span>
        <span class="os-value os-chain-addr">0x59c****de0db</span>
        <img class="os-copy" src="/images/order/copy-dark.png" />
      </div>
      <div class="os-row">
        <span class="os-label">订单金额:</span>
        <span class="os-value os-amount">￥NaN</span>
      </div>
    </div>

    <!-- 支付方式 -->
    <div class="os-pay">
      <div class="os-pay-icon">汇</div>
      <div class="os-pay-name">汇付</div>
      <div class="os-pay-desc">（安全便捷,交易更高效）</div>
      <div class="os-pay-unsupported">未支持该支付通道收款</div>
    </div>

    <!-- 底部支付栏 -->
    <div class="os-bar">
      <div class="os-bar-price">￥<span>NaN</span></div>
      <div class="os-pay-btn">立即支付</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.os-page { position:relative; min-height:100vh; background:#fff; padding-bottom:70px; }

.os-navbar { position:relative; height:44px; background:#fff; }
.os-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.os-title {
  position:absolute; left:91px; top:10px; width:208px;
  text-align:center; font-size:17px; font-weight:700; color:#000; line-height:25px;
}

/* 顶部提示条 */
.os-tip {
  position:relative; left:16px; top:16px; width:358px; height:24px;
  background:#f4f6fa; border-radius:8px; padding:8px; box-sizing:border-box;
}

/* 订单信息卡 */
.os-info-card {
  position:relative; left:16px; top:40px; width:358px; height:112px;
  background:#f4f6fa; border-radius:8px; padding:8px 8px; box-sizing:border-box;
}
.os-row { position:relative; height:20px; margin-bottom:16px; display:flex; align-items:center; }
.os-row-chain { margin-bottom:16px; }
.os-label { font-size:14px; color:#999; }
.os-value { position:absolute; right:0; font-size:14px; color:#000; }
.os-chain-addr { right:22px; }
.os-copy { position:absolute; right:0; width:14px; height:14px; }
.os-amount { font-size:16px; font-weight:500; }

/* 支付方式 */
.os-pay {
  position:relative; left:16px; top:56px; width:358px; height:48px;
  background:#f7f7f7; border-radius:10px;
  display:flex; align-items:center; padding:0 12px; box-sizing:border-box;
}
.os-pay-icon {
  width:20px; height:20px; border-radius:50%; background:#4a7ce0;
  color:#fff; font-size:10px; display:flex; align-items:center; justify-content:center;
  flex-shrink:0;
}
.os-pay-name { font-size:13px; color:#111; margin-left:10px; }
.os-pay-desc { font-size:10px; color:#b0b0b0; margin-left:4px; }
.os-pay-unsupported { position:absolute; right:16px; font-size:15px; color:#8c8c8c; }

/* 底部支付栏 */
.os-bar {
  position:fixed; left:0; right:0; bottom:0; height:62px;
  background:#f4f6fa; z-index:20;
  display:flex; align-items:center; justify-content:space-between;
  padding:0 16px; box-sizing:border-box;
}
.os-bar-price { font-size:15px; font-weight:500; color:#000; }
.os-bar-price span { font-size:20px; }
.os-pay-btn {
  width:249px; height:47px; border-radius:23px;
  background:#ff7800; color:#fff; font-size:15px; font-weight:600;
  display:flex; align-items:center; justify-content:center;
}
</style>
