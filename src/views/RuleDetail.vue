<template>
  <div class="mobile-rules-wrap">
    <div class="rd-navbar">
      <div class="rd-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
    </div>
    <div class="mobile-rules-container">
      <div class="info-card">
        <div class="info-item"><span class="info-label">🎫 藏品名称</span><span class="info-value">Good 夺宝卡</span></div>
        <div class="info-item"><span class="info-label">💰 申购价格</span><span class="info-value">99元/份</span></div>
        <div class="info-item"><span class="info-label">📦 发行总量</span><span class="info-value">100,000份</span></div>
        <div class="info-item"><span class="info-label">⏰ 申购时间</span><span class="info-value" style="font-size: 13px;">2026.01.01 14:00 - 2026.01.02 14:00</span></div>
      </div>

      <div class="rule-section">
        <h3 class="section-title">📊 申购规则</h3>
        <div class="rule-item highlight">
          <span class="rule-icon">👤</span>
          <p> 单个用户最大申购数量： <strong class="emphasize">10份</strong><br /><small>(每个账户最多申购10份Good 夺宝卡)</small></p>
        </div>
        <div class="rule-item">
          <span class="rule-icon">📈</span>
          <p> 发行总量： <strong class="emphasize">100,000份</strong><br /><small>Good 夺宝卡总发行数量为10万份</small></p>
        </div>
      </div>

      <div class="rule-section">
        <h3 class="section-title">🔄 申购流程</h3>
        <div class="rule-item">
          <span class="rule-icon">1️⃣</span>
          <p> 用户可在申购时间内进行申购 <br /><small>2026年1月1日14:00至1月2日14:00</small></p>
        </div>
        <div class="rule-item">
          <span class="rule-icon">2️⃣</span>
          <p> 每个用户最多申购 <strong>10份</strong> Good 夺宝卡 <br /><small>按账户实名信息计算</small></p>
        </div>
        <div class="rule-item">
          <span class="rule-icon">3️⃣</span>
          <p> 申购价格为 <strong class="emphasize">99元/份</strong><br /><small>申购时需确保账户余额充足</small></p>
        </div>
      </div>

      <div class="rule-section">
        <h3 class="section-title">📋 结果与退款</h3>
        <div class="rule-item">
          <span class="rule-icon">✅</span>
          <p> 申购结束后公布中签结果 <br /><small>成功中签的用户将获得Good 夺宝卡</small></p>
        </div>
        <div class="rule-item highlight">
          <span class="rule-icon">💸</span>
          <p> 未中签的申购金额将 <strong class="refund">全额原路退回</strong><br /><small>申购失败的资金将自动退回至原支付账户</small></p>
        </div>
        <div class="rule-item">
          <span class="rule-icon">⏱️</span>
          <p> 退款将在申购结束后 <strong>1-3个工作日内</strong> 完成 <br /><small>具体到账时间以银行/支付机构为准</small></p>
        </div>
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
.mobile-rules-wrap { position: relative; width: 100%; min-height: 100vh; background: #f8f9fa; }
.rd-navbar { position: relative; width: 100%; height: 44px; }
.rd-back { position: absolute; left: 13px; top: 12px; width: 8px; height: 14px; z-index: 2; }
.rd-back img { width: 8px; height: 14px; }

.mobile-rules-container {
  padding: 12px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  max-width: 100%;
  box-sizing: border-box;
  color: #333;
  line-height: 1.5;
  background-color: #f8f9fa;
  margin-top: -44px;
  padding-top: 56px;
}
.info-card {
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 20px;
  color: #fff;
  box-shadow: rgba(102, 126, 234, 0.2) 0 6px 20px;
}
.info-item { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
.info-item:last-child { border-bottom: none; }
.info-label { font-size: 14px; opacity: 0.9; }
.info-value { font-size: 16px; font-weight: 600; text-align: right; }
.rule-section {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: rgba(0, 0, 0, 0.05) 0 4px 12px;
  border: 1px solid #f0f0f0;
}
.section-title {
  font-size: 18px;
  color: #2c3e50;
  margin: 0 0 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #f0f0f0;
  font-weight: 700;
}
.rule-item { display: flex; align-items: flex-start; padding: 14px 0; border-bottom: 1px solid #f5f5f5; }
.rule-item:last-child { border-bottom: none; }
.rule-item.highlight { background-color: #f0f7ff; border-radius: 12px; padding: 16px; margin: 12px -8px; border-left: 4px solid #1a73e8; }
.rule-icon { font-size: 22px; margin-right: 16px; margin-top: 2px; flex-shrink: 0; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; background: #f8f9fa; border-radius: 8px; }
.rule-item p { margin: 0; font-size: 15px; }
.rule-item small { display: block; color: #666; font-size: 13px; line-height: 18.2px; margin-top: 4px; }
.rule-item strong { font-weight: 700; }
.emphasize { color: #1a73e8; font-weight: 700; }
.refund { color: #4caf50; font-weight: 700; }
</style>
