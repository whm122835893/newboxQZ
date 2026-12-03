<template>
  <div class="ki-page">
    <!-- 顶部导航 -->
    <div class="ki-navbar">
      <div class="ki-back" @click="goBack"></div>
      <div class="ki-nav-title">详情</div>
      <div class="ki-switch" @click="goBuy">切换购买</div>
    </div>

    <!-- 欢迎横幅 -->
    <div class="ki-banner"><img src="/images/kline/welcome-banner.png" /></div>

    <!-- 藏品名称 -->
    <div class="ki-name-row">
      <span class="ki-name-label">藏品名称</span>
      <span class="ki-name-value">比太</span>
    </div>

    <!-- 价格与涨跌 -->
    <div class="ki-price-row">
      <span class="ki-price">112.34CNY</span>
      <span class="ki-change">-0.53%</span>
    </div>

    <!-- 数据指标 -->
    <div class="ki-metrics">
      <div class="ki-metric"><span class="ki-label">流通：</span><span class="ki-value">30000</span></div>
      <div class="ki-metric ki-metric-r"><span class="ki-label">最近5min成交量：</span><span class="ki-value">30000</span></div>
      <div class="ki-metric"><span class="ki-label">24h最高：</span><span class="ki-value">30000</span></div>
      <div class="ki-metric ki-metric-r"><span class="ki-label">最近1h成交量：</span><span class="ki-value">30000</span></div>
      <div class="ki-metric"><span class="ki-label">24h最低：</span><span class="ki-value">30000</span></div>
      <div class="ki-metric ki-metric-r"><span class="ki-label">今日成交量：</span><span class="ki-value">30000</span></div>
    </div>

    <!-- Tab -->
    <div class="ki-tabs">
      <div class="ki-tab active">行情</div>
      <div class="ki-tab">相关公告</div>
      <div class="ki-tab">成交记录</div>
      <div class="ki-tab">换手榜</div>
      <div class="ki-tab">寄售</div>
    </div>

    <!-- 底部操作栏 -->
    <div class="ki-footer">
      <div class="ki-btn ki-btn-alert">开启行情提醒</div>
      <div class="ki-btn ki-btn-trade">批量买卖</div>
      <div class="ki-follow">
        <div class="ki-follow-icon">☆</div>
        <div class="ki-follow-text">关注</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const goBuy = () => router.push('/pages/kline/buy')
</script>

<style scoped>
.ki-page {
  position: relative; width: 100%; min-height: 100vh;
  background-color: #232744; overflow: hidden;
}
.ki-navbar { position: relative; height: 44px; }
.ki-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  opacity: 0; cursor: pointer;
}
.ki-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 17px; font-weight: 700; color: #fff;
}
.ki-switch {
  position: absolute; left: 329px; top: 13.5px; width: 48px; height: 17px;
  text-align: right; line-height: 17px; font-size: 12px; color: #fff; cursor: pointer;
}
.ki-banner {
  position: absolute; left: 13px; top: 52px; width: 364px; height: 148.5px;
  border-radius: 18px; overflow: hidden;
}
.ki-banner img { width: 364px; height: 148.5px; object-fit: fill; display: block; }
.ki-name-row {
  position: absolute; left: 13px; top: 209px; width: 364px; height: 24px;
  display: flex; align-items: center; gap: 10px;
}
.ki-name-label { font-size: 16px; color: #fff; }
.ki-name-value { font-size: 12px; color: #7a7a7a; }
.ki-price-row {
  position: absolute; left: 13px; top: 241.5px; width: 364px; height: 24px;
  display: flex; align-items: center; gap: 10px;
}
.ki-price { font-size: 16px; color: #333; line-height: 24px; }
.ki-change { font-size: 12px; color: #333; }
.ki-metrics { position: absolute; left: 13px; top: 273.5px; width: 364px; height: 68px; }
.ki-metric {
  position: absolute; left: 0; height: 17px; line-height: 17px;
  font-size: 12px; white-space: nowrap;
}
.ki-metric-r { left: 163.8px; }
.ki-metric:nth-child(1) { top: 0; }
.ki-metric:nth-child(2) { top: 0; }
.ki-metric:nth-child(3) { top: 21px; }
.ki-metric:nth-child(4) { top: 21px; }
.ki-metric:nth-child(5) { top: 42px; }
.ki-metric:nth-child(6) { top: 42px; }
.ki-label { color: #7a7a7a; }
.ki-value { color: #fff; }
.ki-tabs {
  position: absolute; left: 0; top: 356.5px; width: 390px; height: 21px;
  display: flex; overflow: hidden;
}
.ki-tab {
  flex: 0 0 104px; width: 104px; text-align: center; line-height: 21px;
  font-size: 15px; color: #414141;
}
.ki-tab.active { color: #fff; }
.ki-footer {
  position: absolute; left: 0; top: 782px; width: 390px; height: 62px;
}
.ki-btn {
  position: absolute; top: 11.5px; width: 149px; height: 39px;
  border-radius: 26px; text-align: center; line-height: 39px;
  font-size: 15px; color: #fff;
}
.ki-btn-alert { left: 16px; background: #e78dd2; }
.ki-btn-trade { left: 183px; background: #eaab4b; }
.ki-follow { position: absolute; left: 350px; top: 11.5px; width: 24px; height: 39px; }
.ki-follow-icon { width: 24px; height: 24px; text-align: center; line-height: 24px; font-size: 18px; color: #fff; }
.ki-follow-text { width: 24px; text-align: center; font-size: 10px; color: #fff; }
</style>
