<template>
  <div class="se-page">
    <!-- 顶部导航 -->
    <div class="se-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
    <div class="se-title">委托购买</div>

    <!-- 委托价格 -->
    <div class="se-label">委托价格</div>
    <div class="se-input-box"><input v-model="price" type="number" placeholder="请输入价格" /></div>

    <!-- 购买数量 -->
    <div class="se-label se-label-qty">购买数量</div>
    <div class="se-stepper">
      <div class="se-step-btn se-minus" @click="changeQty(-1)">−</div>
      <input class="se-qty-input" v-model.number="qty" type="number" min="1" />
      <div class="se-step-btn se-plus" @click="changeQty(1)">+</div>
    </div>

    <!-- 支付方式 -->
    <div class="se-label se-label-pay">支付方式</div>
    <div class="se-pay-box">
      <div class="se-pay-check"><span class="se-check-inner"></span></div>
      <div class="se-wallet-name">A钱包</div>
    </div>

    <!-- 底部结算 -->
    <div class="se-bar">
      <div class="se-total">合计：￥--</div>
      <div class="se-pay-btn" @click="onPay">预付</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const qty = ref(1)
const price = ref('')
const changeQty = (d) => { qty.value = Math.max(1, qty.value + d) }
const onPay = () => {}
</script>

<style scoped>
.se-page { position: relative; width: 100%; min-height: 100vh; background: #fff; }

.se-back { position: absolute; left: 13px; top: 15px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; z-index: 2; }
.se-back img { width: 8px; height: 14px; }
.se-title { position: absolute; left: 50%; transform: translateX(-50%); top: 10px; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; z-index: 2; }

.se-label { position: absolute; left: 16px; top: 116px; font-size: 16px; font-weight: 500; color: #000; line-height: 22px; }
.se-label-qty { top: 201px; }
.se-label-pay { top: 284px; }

.se-input-box { position: absolute; left: 16px; top: 148px; width: 358px; height: 41px; border: 1px solid #d2d2d2; border-radius: 8px; box-sizing: border-box; display: flex; align-items: center; padding: 0 9px; }
.se-input-box input { width: 100%; border: none; outline: none; font-size: 14px; color: #000; background: transparent; }
.se-input-box input::placeholder { color: #808080; }

.se-stepper { position: absolute; left: 16px; top: 233px; display: flex; height: 31px; }
.se-step-btn { width: 39px; height: 31px; background: #f9fafb; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #000; cursor: pointer; }
.se-minus { border-radius: 4px 0 0 4px; color: #4a4a4a; }
.se-plus { border-radius: 4px; }
.se-qty-input { width: 87px; height: 31px; border: none; background: #f9fafb; text-align: center; font-size: 15px; color: #000; outline: none; -moz-appearance: textfield; }
.se-qty-input::-webkit-inner-spin-button { -webkit-appearance: none; }

.se-pay-box { position: absolute; left: 16px; top: 314px; width: 358px; height: 69px; border: 1px solid #262626; border-radius: 8px; box-sizing: border-box; display: flex; align-items: center; padding: 0 19px; }
.se-pay-check { position: relative; width: 20px; height: 20px; border: 1.5px solid #b0b0b0; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.se-check-inner { width: 8px; height: 4px; border-left: 1.5px solid #999; border-bottom: 1.5px solid #999; transform: rotate(-45deg) translate(1px, -1px); }
.se-wallet-name { margin-left: 1px; font-size: 16px; color: #000; }

.se-bar { position: absolute; left: 0; bottom: 0; width: 100%; height: 70px; display: flex; align-items: center; padding: 0 16px; box-sizing: border-box; }
.se-total { font-size: 14px; color: #000; }
.se-pay-btn { position: absolute; left: 203px; top: 10px; width: 171px; height: 47px; border-radius: 23px; background: #ff7800; color: #fff; font-size: 15px; font-weight: 600; display: flex; align-items: center; justify-content: center; }
</style>
