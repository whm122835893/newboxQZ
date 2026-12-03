<template>
  <div class="ei-page">
    <!-- 顶部导航 -->
    <div class="ei-navbar">
      <div class="ei-back" @click="goBack"></div>
      <div class="ei-title">委托订单详情</div>
    </div>

    <!-- 商品卡（空数据：黑色占位） -->
    <div class="ei-goods-card">
      <div class="ei-cover"></div>
      <div class="ei-goods-info">
        <div class="ei-goods-meta">当前藏品最高价：¥ 0</div>
        <div class="ei-goods-meta">当前藏品求购价：¥ 0</div>
      </div>
    </div>

    <!-- 金额卡 -->
    <div class="ei-amount-card">
      <div class="ei-amount-row">
        <span class="ei-amount-label">委托单价</span>
        <span class="ei-amount-value">¥ 0</span>
      </div>
      <div class="ei-amount-row">
        <span class="ei-amount-label">应付金额</span>
        <span class="ei-amount-value">¥ 0</span>
      </div>
      <div class="ei-amount-row">
        <span class="ei-amount-label">支付钱包</span>
        <span class="ei-amount-value">--</span>
      </div>
    </div>

    <!-- 委托订单卡 -->
    <div class="ei-order-card">
      <div class="ei-section-title">委托订单</div>
      <div class="ei-field">
        <span class="ei-field-label">订单编号</span>
        <span class="ei-field-value ei-sn"></span>
      </div>
      <div class="ei-field">
        <span class="ei-field-label">支付方式</span>
        <span class="ei-field-value ei-field-right">--</span>
      </div>
      <div class="ei-field">
        <span class="ei-field-label">支付时间</span>
        <span class="ei-field-value ei-field-right">Invalid Date</span>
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
.ei-page { position:relative; min-height:100vh; background:#f7f7f7; padding-bottom:22px; }

.ei-navbar { position:relative; height:65px; background:transparent; }
.ei-back {
  position:absolute; left:18px; top:37px; width:12px; height:12px;
  background:transparent; cursor:pointer;
}
.ei-title {
  position:absolute; left:147px; top:32px; width:96px;
  text-align:center; font-size:16px; color:#111; line-height:22px;
}

/* 商品卡 */
.ei-goods-card {
  position:relative; left:18px; top:0; width:354px; height:107px;
  background:#fff; border-radius:11px;
}
.ei-cover {
  position:absolute; left:12px; top:12px; width:83px; height:83px;
  border-radius:8px; background:#111;
}
.ei-goods-info { position:absolute; left:105px; top:34px; width:237px; height:50px; }
.ei-goods-meta { position:absolute; left:0; font-size:15px; color:#8c8c8c; line-height:20px; }
.ei-goods-meta:nth-of-type(1) { top:0; }
.ei-goods-meta:nth-of-type(2) { top:25px; }

/* 金额卡 */
.ei-amount-card {
  position:relative; left:18px; top:12px; width:354px; height:143px;
  background:#fff; border-radius:11px; padding:4px 14px; box-sizing:border-box;
}
.ei-amount-row {
  position:relative; height:45px; display:flex; align-items:center; justify-content:space-between;
}
.ei-amount-label { font-size:14px; font-weight:600; color:#111; }
.ei-amount-value { font-size:14px; font-weight:600; color:#111; text-align:right; }

/* 委托订单卡 */
.ei-order-card {
  position:relative; left:18px; top:24px; width:354px; height:143px;
  background:#fff; border-radius:11px; padding:14px; box-sizing:border-box;
}
.ei-section-title { position:absolute; left:14px; top:14px; font-size:14px; font-weight:600; color:#111; }
.ei-field {
  position:relative; height:18px; display:flex; align-items:center;
  margin-top:21px;
}
.ei-field:first-of-type { margin-top:37px; }
.ei-field-label { font-size:13px; color:#8c8c8c; width:52px; flex-shrink:0; }
.ei-field-value { font-size:13px; color:#111; }
.ei-sn { position:absolute; left:119px; }
.ei-field-right { position:absolute; right:0; }
</style>
