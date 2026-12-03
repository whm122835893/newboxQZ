<template>
  <div class="sbb-page">
    <!-- 顶部导航 -->
    <div class="sbb-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
    <div class="sbb-title">发起求购</div>

    <!-- 藏品卡片 -->
    <div class="sbb-card sbb-card-top">
      <div class="sbb-thumb"></div>
      <div class="sbb-prices">
        <div>当前藏品最高价：¥ 0</div>
        <div>当前藏品求购价：¥ 0</div>
      </div>
      <div class="sbb-back-market" @click="goMarket">返回市场</div>
    </div>

    <!-- 中间大卡：求购数量 + 单价 + 支付方式 -->
    <div class="sbb-card sbb-card-main">
      <!-- 求购数量 -->
      <div class="sbb-label" style="left:14px; top:14px">求购数量</div>
      <div class="sbb-stepper">
        <div class="sbb-step-btn sbb-minus" @click="changeQty(-1)">−</div>
        <input class="sbb-qty-input" v-model.number="qty" type="number" min="1" />
        <div class="sbb-step-btn sbb-plus" @click="changeQty(1)">+</div>
      </div>

      <!-- 求购单价 -->
      <div class="sbb-label" style="left:14px; top:97px">求购单价</div>
      <div class="sbb-price-input-wrap">
        <span class="sbb-yen">¥</span>
        <input class="sbb-price-input" v-model="price" type="number" placeholder="请输入价格" />
        <span class="sbb-unit">元/份</span>
      </div>

      <!-- 支付方式 -->
      <div class="sbb-label" style="left:14px; top:184px">支付方式</div>
      <div class="sbb-pay-row">
        <div class="sbb-wallet-icon">A</div>
        <div class="sbb-wallet-name">A钱包</div>
        <div class="sbb-pay-check"></div>
      </div>
    </div>

    <!-- 求购说明 -->
    <div class="sbb-card sbb-card-desc">
      <div class="sbb-label" style="left:14px; top:14px">求购说明</div>
      <div class="sbb-desc-text" style="margin:39px 14px 0">1.自发求购订单您可选择求购信息的有效时长，当前默认选择为7 天。在有效期限内，您的求购信息会展示给持有该藏品且有意出售的卖家。</div>
      <div class="sbb-desc-text" style="margin:6px 14px 0">2.若在期限内有卖家接受您的求购条件，系统将自动匹配并推进交易结算，若期限结束仍未成功匹配，已冻结的相应资金会解冻并退回您的账户。</div>
    </div>

    <!-- 底部结算 -->
    <div class="sbb-bar">
      <div class="sbb-total">合计：<span>¥--</span></div>
      <div class="sbb-pay-btn" @click="onPay">预付</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const goMarket = () => router.push('/pages/market/market')
const qty = ref(1)
const price = ref('')
const changeQty = (d) => { qty.value = Math.max(1, qty.value + d) }
const onPay = () => {}
</script>

<style scoped>
.sbb-page { position: relative; width: 100%; min-height: 100vh; background: #f8f8f9; overflow: hidden; padding-bottom: 70px; }

/* 顶部导航 */
.sbb-back { position: absolute; left: 13px; top: 15px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; z-index: 2; }
.sbb-back img { width: 8px; height: 14px; }
.sbb-title { position: absolute; left: 50%; transform: translateX(-50%); top: 10px; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; z-index: 2; }

/* 通用卡片 */
.sbb-card { position: absolute; left: 19px; width: 352px; background: #fff; border-radius: 11px; }
.sbb-card-top { top: 44px; height: 100px; }
.sbb-card-main { top: 156px; height: 276px; }
.sbb-card-desc { top: 444px; height: 155px; }

/* 藏品卡片 */
.sbb-thumb { position: absolute; left: 9px; top: 14px; width: 72px; height: 72px; border-radius: 8px; background: #0a0a0a; }
.sbb-prices { position: absolute; left: 94px; top: 36px; font-size: 11px; color: #9a9a9a; line-height: 20px; }
.sbb-back-market { position: absolute; right: 10px; top: 43px; padding: 7px 10px; background: #0a0a0a; color: #fff; font-size: 11px; border-radius: 6px; white-space: nowrap; }

/* 标签 */
.sbb-label { position: absolute; font-size: 15px; color: #111; line-height: 20px; }

/* 求购数量 */
.sbb-stepper { position: absolute; left: 14px; top: 44px; display: flex; height: 37px; }
.sbb-step-btn { width: 39px; height: 37px; background: #f5f5f5; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #111; cursor: pointer; }
.sbb-minus { border-radius: 8px 0 0 8px; }
.sbb-plus { border-radius: 0 8px 8px 0; }
.sbb-qty-input { width: 83px; height: 37px; border: none; background: #f5f5f5; text-align: center; font-size: 15px; color: #111; outline: none; -moz-appearance: textfield; }
.sbb-qty-input::-webkit-inner-spin-button { -webkit-appearance: none; }

/* 求购单价 */
.sbb-price-input-wrap { position: absolute; left: 14px; top: 127px; width: 324px; height: 41px; background: #f5f5f5; border-radius: 8px; display: flex; align-items: center; padding: 0 12px; box-sizing: border-box; }
.sbb-yen { font-size: 14px; color: #111; margin-right: 6px; }
.sbb-price-input { flex: 1; border: none; background: transparent; font-size: 13px; color: #111; outline: none; }
.sbb-price-input::placeholder { color: #c8c8c8; }
.sbb-unit { font-size: 12px; color: #9a9a9a; }

/* 支付方式 */
.sbb-pay-row { position: absolute; left: 14px; top: 214px; width: 324px; height: 48px; background: #f5f5f5; border-radius: 10px; display: flex; align-items: center; padding: 0 12px; box-sizing: border-box; }
.sbb-wallet-icon { width: 20px; height: 20px; border-radius: 50%; background: #0a0a0a; color: #fff; font-size: 11px; display: flex; align-items: center; justify-content: center; }
.sbb-wallet-name { margin-left: 8px; font-size: 13px; color: #111; }
.sbb-pay-check { margin-left: auto; font-size: 20px; color: #c8c8c8; }

/* 求购说明 */
.sbb-desc-text { position: relative; margin: 39px 19px 0; font-size: 12px; color: #686868; line-height: 16px; }
.sbb-desc-text + .sbb-desc-text { margin-top: 6px; }

/* 底部结算 */
.sbb-bar { position: fixed; left: 0; bottom: 0; width: 100%; height: 70px; background: #fff; display: flex; align-items: center; padding: 0 18px; box-sizing: border-box; z-index: 10; box-shadow: 0 -1px 6px rgba(0,0,0,0.05); }
.sbb-total { font-size: 13px; color: #111; }
.sbb-total span { font-size: 16px; font-weight: 600; }
.sbb-pay-btn { margin-left: auto; width: 170px; height: 40px; border-radius: 8px; background: #9a9a9a; color: #fff; font-size: 15px; display: flex; align-items: center; justify-content: center; }
</style>
