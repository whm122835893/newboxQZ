<template>
  <div class="od-page">
    <!-- 顶部导航 -->
    <div class="od-navbar">
      <div class="od-back" @click="goBack"></div>
      <div class="od-title">订单空投转入成功</div>
    </div>

    <!-- 商品卡 -->
    <div class="od-goods-card">
      <img class="od-cover" src="/images/order/goods-cover.jpg" />
      <div class="od-goods-info">
        <div class="od-goods-name">I’m sorry合成资格抽奖卡</div>
        <div class="od-goods-meta">当前藏品最高价：¥ 0</div>
        <div class="od-goods-meta">当前藏品求购价：¥ 0</div>
      </div>
    </div>

    <!-- 金额卡 -->
    <div class="od-amount-card">
      <div class="od-amount-row">
        <span class="od-amount-label">藏品金额</span>
        <span class="od-amount-value">¥ 0.00</span>
      </div>
      <div class="od-amount-row">
        <span class="od-amount-label">应付金额</span>
        <span class="od-amount-value">¥ 0.00</span>
      </div>
      <div class="od-amount-row">
        <span class="od-amount-label">支付钱包</span>
        <span class="od-amount-value">--</span>
      </div>
    </div>

    <!-- 购买订单卡 -->
    <div class="od-order-card">
      <div class="od-section-title">购买订单</div>
      <div class="od-field">
        <span class="od-field-label">订单编号</span>
        <span class="od-field-value od-sn">2026091912323551499951686180</span>
      </div>
      <div class="od-field">
        <span class="od-field-label">支付方式</span>
        <span class="od-field-value od-field-right">--</span>
      </div>
      <div class="od-field">
        <span class="od-field-label">支付时间</span>
        <span class="od-field-value od-field-right">2026-09-19 12:32:35</span>
      </div>
    </div>

    <!-- 底部按钮 -->
    <div class="od-bar">
      <div class="od-btn od-btn-cancel">取消订单</div>
      <div class="od-btn od-btn-continue">继续购买</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.od-page { position:relative; min-height:100vh; background:#f7f7f7; padding-bottom:80px; }

.od-navbar { position:relative; height:44px; background:#f7f7f7; }
.od-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.od-title {
  position:absolute; left:91px; top:11px; width:208px;
  text-align:center; font-size:16px; font-weight:700; color:#111; line-height:22px;
}

/* 商品卡 */
.od-goods-card {
  position:relative; left:18px; top:0; width:354px; height:107px;
  background:#fff; border-radius:11px;
}
.od-cover {
  position:absolute; left:12px; top:12px; width:83px; height:83px;
  border-radius:8px; object-fit:cover;
}
.od-goods-info { position:absolute; left:105px; top:19px; width:237px; height:69px; }
.od-goods-name {
  position:absolute; left:0; top:0; font-size:14px; color:#111;
  white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:237px;
}
.od-goods-meta { position:absolute; left:0; font-size:15px; color:#8c8c8c; line-height:20px; }
.od-goods-meta:nth-of-type(2) { top:24px; }
.od-goods-meta:nth-of-type(3) { top:49px; }

/* 金额卡 */
.od-amount-card {
  position:relative; left:18px; top:12px; width:354px; height:143px;
  background:#fff; border-radius:11px; padding:4px 14px; box-sizing:border-box;
}
.od-amount-row {
  position:relative; height:45px; display:flex; align-items:center; justify-content:space-between;
}
.od-amount-label { font-size:14px; color:#111; }
.od-amount-value { font-size:14px; color:#111; text-align:right; }

/* 购买订单卡 */
.od-order-card {
  position:relative; left:18px; top:24px; width:354px; height:143px;
  background:#fff; border-radius:11px; padding:14px; box-sizing:border-box;
}
.od-section-title { position:absolute; left:14px; top:14px; font-size:14px; color:#111; }
.od-field {
  position:relative; height:18px; display:flex; align-items:center;
  margin-top:21px;
}
.od-field:first-of-type { margin-top:37px; }
.od-field-label { font-size:13px; color:#8c8c8c; width:52px; flex-shrink:0; }
.od-field-value { font-size:13px; color:#111; }
.od-sn { position:absolute; left:119px; width:187px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.od-field-right { position:absolute; right:0; }

/* 底部按钮 */
.od-bar {
  position:fixed; left:0; right:0; bottom:0; height:70px;
  background:#fff; z-index:20; display:flex; align-items:center;
  padding:0 12px; box-sizing:border-box; gap:12px;
}
.od-btn {
  height:45px; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
  font-size:15px;
}
.od-btn-cancel { width:135px; background:#fff; border:1px solid #d9d9d9; color:#111; box-sizing:border-box; }
.od-btn-continue { flex:1; background:#070708; color:#fff; }
</style>
