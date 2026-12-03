<template>
  <div class="cg-page">
    <!-- 顶部导航 -->
    <div class="cg-navbar">
      <div class="cg-back" @click="goBack"><img src="/images/notice/back_btn.png" /></div>
      <div class="cg-title">发起寄售</div>
    </div>

    <!-- 卡片1：价格信息 -->
    <div class="cg-card cg-card-price">
      <div class="cg-cover"></div>
      <div class="cg-price-lines">
        <div class="cg-price-line">当前藏品最高价：¥ --</div>
        <div class="cg-price-line">当前藏品求购价：¥ --</div>
      </div>
      <div class="cg-market-btn">返回市场</div>
    </div>

    <!-- 卡片2：寄售单价 + 收款方式 + 金额 -->
    <div class="cg-card cg-card-form">
      <div class="cg-label">寄售单价</div>
      <div class="cg-price-input">
        <span class="cg-price-symbol">¥</span>
        <input class="cg-price-field" type="number" placeholder="请输入寄售单价" />
        <span class="cg-price-unit">元/份</span>
      </div>
      <div class="cg-label cg-label-pay">收款方式</div>
      <div class="cg-pay-card">
        <div class="cg-pay-avatar">F</div>
        <div class="cg-pay-info">
          <div class="cg-pay-name">汇付钱包</div>
          <div class="cg-pay-desc">安全便捷,交易更高效</div>
        </div>
        <div class="cg-pay-check">✓</div>
      </div>
    </div>

    <!-- 金额行（源站位于卡片2下方、页面背景上） -->
    <div class="cg-amounts">
      <div class="cg-amount-row"><span>总售价</span><span class="cg-amount-val">¥0</span></div>
      <div class="cg-amount-row"><span>综合服务费(0%)</span><span class="cg-amount-val">- ¥0.00</span></div>
      <div class="cg-amount-row"><span>预计收入</span><span class="cg-amount-val">¥0.00</span></div>
    </div>

    <!-- 卡片3：寄售说明 -->
    <div class="cg-card cg-card-note">
      <div class="cg-label">寄售说明</div>
      <div class="cg-note-text cg-note-1">1.商品未经购买前,可取消上架,取消挂单后三分钟禁止挂单.一经购买,无法取消上架。</div>
      <div class="cg-note-text cg-note-2">2你将获得除综合服务费 (0%) 之外的所有收入.</div>
    </div>

    <!-- 底部提交栏 -->
    <div class="cg-footer">
      <div class="cg-submit">发起寄售</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.cg-page { position: relative; width: 100%; min-height: 100vh; background: #f8f8f9; padding-bottom: 70px; }

.cg-navbar { position: relative; width: 100%; height: 44px; background: #fff; }
.cg-back { position: absolute; left: 13px; top: 15px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: flex-start; z-index: 2; }
.cg-back img { width: 8px; height: 14px; }
.cg-title { position: absolute; left: 50%; transform: translateX(-50%); top: 9.5px; width: 208px; text-align: center; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; }

.cg-card { position: absolute; left: 19px; width: 352px; background: #fff; border-radius: 11px; }

/* 卡片1 */
.cg-card-price { top: 44px; height: 120px; }
.cg-cover { position: absolute; left: 14px; top: 24px; width: 72px; height: 72px; background: #111; border-radius: 10px; }
.cg-price-lines { position: absolute; left: 98px; top: 20px; width: 144px; display: flex; flex-direction: column; gap: 6px; }
.cg-price-line { width: 144px; font-size: 15px; color: #9a9a9a; line-height: 20px; }
.cg-market-btn { position: absolute; left: 254px; top: 45.5px; width: 84px; height: 29px; background: #000; border-radius: 6px; color: #fff; font-size: 15px; text-align: center; line-height: 29px; }

/* 卡片2 */
.cg-card-form { top: 176px; height: 211px; }
.cg-label { position: absolute; left: 14px; top: 14px; font-size: 15px; color: #111; line-height: 20px; }
.cg-label-pay { top: 101px; font-size: 14px; color: #000; }
.cg-price-input { position: absolute; left: 14px; top: 44px; width: 324px; height: 41px; background: #f5f5f5; border-radius: 8px; display: flex; align-items: center; }
.cg-price-symbol { position: absolute; left: 12px; font-size: 14px; color: #111; line-height: 19px; }
.cg-price-field { position: absolute; left: 27px; top: 0; width: 250px; height: 41px; border: none; outline: none; background: transparent; font-size: 13px; color: #111; }
.cg-price-field::placeholder { color: #c8c8c8; }
.cg-price-unit { position: absolute; right: 12px; font-size: 12px; color: #999; line-height: 16px; }
.cg-pay-card { position: absolute; left: 14px; top: 130px; width: 324px; height: 57px; background: #f5f5f5; border-radius: 10px; display: flex; align-items: center; padding: 0 12px; }
.cg-pay-avatar { width: 28px; height: 28px; border-radius: 50%; background: #000; color: #fff; font-size: 15px; font-weight: 700; text-align: center; line-height: 28px; flex-shrink: 0; }
.cg-pay-info { margin-left: 10px; flex: 1; }
.cg-pay-name { font-size: 13px; color: #000; line-height: 18px; }
.cg-pay-desc { font-size: 11px; color: #999; line-height: 16px; }
.cg-pay-check { font-size: 15px; color: #000; width: 20px; text-align: right; }
.cg-amounts { position: absolute; left: 23px; top: 399px; width: 344px; display: flex; flex-direction: column; gap: 12px; }
.cg-amount-row { display: flex; justify-content: space-between; font-size: 13px; color: #111; line-height: 18px; }
.cg-amount-val { color: #000; font-weight: 500; }

/* 卡片3 */
.cg-card-note { top: 489px; height: 107px; }
.cg-card-note .cg-label { font-size: 14px; }
.cg-note-text { position: absolute; left: 14px; width: 324px; font-size: 12px; color: #999; line-height: 19px; }
.cg-note-1 { top: 43px; }
.cg-note-2 { top: 80px; }

/* 底部 */
.cg-footer { position: fixed; left: 0; bottom: 0; width: 100%; height: 57px; background: #fff; }
.cg-submit { position: absolute; left: 18px; top: 6px; width: 354px; height: 45px; background: rgba(0,0,0,0.5); border-radius: 6px; color: #fff; font-size: 15px; font-weight: 500; text-align: center; line-height: 45px; }
</style>
