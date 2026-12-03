<template>
  <div class="bi-page">
    <!-- 顶部导航 -->
    <div class="bi-navbar">
      <div class="bi-back" @click="goBack"></div>
      <div class="bi-title">求购订单详情</div>
    </div>

    <!-- 商品卡（空数据：黑色占位） -->
    <div class="bi-goods-card">
      <div class="bi-cover"></div>
      <div class="bi-goods-info">
        <div class="bi-goods-meta">当前藏品最高价：¥ 0</div>
        <div class="bi-goods-meta">当前藏品求购价：¥ 0</div>
      </div>
    </div>

    <!-- 金额卡 -->
    <div class="bi-amount-card">
      <div class="bi-amount-row">
        <span class="bi-amount-label">求购单价</span>
        <span class="bi-amount-value">¥ 0</span>
      </div>
      <div class="bi-amount-row">
        <span class="bi-amount-label">应付金额</span>
        <span class="bi-amount-value">¥ 0</span>
      </div>
      <div class="bi-amount-row">
        <span class="bi-amount-label">支付钱包</span>
        <span class="bi-amount-value">--</span>
      </div>
    </div>

    <!-- 求购订单卡 -->
    <div class="bi-order-card">
      <div class="bi-section-title">求购订单</div>
      <div class="bi-field">
        <span class="bi-field-label">订单编号</span>
        <span class="bi-field-value bi-sn"></span>
      </div>
      <div class="bi-field">
        <span class="bi-field-label">支付方式</span>
        <span class="bi-field-value bi-field-right">--</span>
      </div>
      <div class="bi-field">
        <span class="bi-field-label">支付时间</span>
        <span class="bi-field-value bi-field-right">Invalid Date</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.bi-page { position:relative; min-height:100vh; background:#f7f7f7; padding-bottom:22px; }

.bi-navbar { position:relative; height:44px; background:#f7f7f7; }
.bi-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.bi-title {
  position:absolute; left:91px; top:11px; width:208px;
  text-align:center; font-size:16px; font-weight:700; color:#111; line-height:22px;
}

/* 商品卡 */
.bi-goods-card {
  position:relative; left:18px; top:0; width:354px; height:107px;
  background:#fff; border-radius:11px;
}
.bi-cover {
  position:absolute; left:12px; top:12px; width:83px; height:83px;
  border-radius:8px; background:#111;
}
.bi-goods-info { position:absolute; left:105px; top:34px; width:237px; height:50px; }
.bi-goods-meta { position:absolute; left:0; font-size:15px; color:#8c8c8c; line-height:20px; }
.bi-goods-meta:nth-of-type(1) { top:0; }
.bi-goods-meta:nth-of-type(2) { top:25px; }

/* 金额卡 */
.bi-amount-card {
  position:relative; left:18px; top:12px; width:354px; height:143px;
  background:#fff; border-radius:11px; padding:4px 14px; box-sizing:border-box;
}
.bi-amount-row {
  position:relative; height:45px; display:flex; align-items:center; justify-content:space-between;
}
.bi-amount-label { font-size:14px; color:#111; }
.bi-amount-value { font-size:14px; color:#111; text-align:right; }

/* 求购订单卡 */
.bi-order-card {
  position:relative; left:18px; top:24px; width:354px; height:143px;
  background:#fff; border-radius:11px; padding:14px; box-sizing:border-box;
}
.bi-section-title { position:absolute; left:14px; top:14px; font-size:14px; color:#111; }
.bi-field {
  position:relative; height:18px; display:flex; align-items:center;
  margin-top:21px;
}
.bi-field:first-of-type { margin-top:37px; }
.bi-field-label { font-size:13px; color:#8c8c8c; width:52px; flex-shrink:0; }
.bi-field-value { font-size:13px; color:#111; }
.bi-sn { position:absolute; left:119px; }
.bi-field-right { position:absolute; right:0; }
</style>
