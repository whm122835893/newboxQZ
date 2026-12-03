<template>
  <Teleport to="body">
    <div v-if="visible" class="tp-root">
      <!-- 遮罩：rgba(0,0,0,0.7) 淡入 300ms（u-popup fade） -->
      <div class="tp-mask" :class="shown ? 'tp-mask-in' : ''" @click="close"></div>
      <!-- 底部弹窗：slide-up 300ms（u-popup mode=bottom 默认） -->
      <div class="tp-wrap" :class="shown ? 'tp-wrap-in' : ''">
        <!-- 批量下单面板（BatchConfirm） -->
        <div v-if="type === 'batch'" class="tp-card" :style="{ minHeight: '431px' }">
          <img class="tp-close" src="/static/newbox/common-popup-close.png" @click="close" alt="" />
          <div class="tp-prod-row tp-prod-row-batch">
            <div class="tp-cover"><img class="tp-cover-img" :src="goods.cover" alt="" /></div>
            <div class="tp-prod-info">
              <div class="tp-name-batch">{{ goods.name }}</div>
              <div class="tp-tags-batch">
                <span class="tp-tag-b tp-tag-b-flux">流通 {{ goods.flow }}份</span>
                <span class="tp-tag-b tp-tag-b-limit">限量 {{ goods.issue }}份</span>
              </div>
              <div class="tp-floor-row">当前地板价：<span class="tp-floor-price">¥ {{ batchPriceInput }}</span></div>
            </div>
          </div>
          <div class="tp-stat-row">
            <div class="tp-stat-box">
              <div class="tp-stat-label">资产创作者</div>
              <div class="tp-creator"><img src="/static/logo/logo.png" alt="" /><span>NewBox</span></div>
            </div>
            <div class="tp-stat-box">
              <div class="tp-stat-label">购买数量</div>
              <div class="tp-stepper">
                <img src="/static/newbox/common-popup-minus.png" @click="qty > 1 && qty--" alt="" />
                <input class="tp-qty-input" type="text" v-model="qty" @change="clampQty" />
                <img src="/static/newbox/common-popup-plus.png" @click="qty++" alt="" />
              </div>
            </div>
          </div>
          <div class="tp-price-label">批量购买单价</div>
          <div class="tp-price-row">
            <div class="tp-price-input-box">
              <span class="tp-price-yen">¥</span>
              <input class="tp-price-input" type="text" v-model="priceInput" />
            </div>
            <div class="tp-max-btn" @click="priceInput = maxPrice">市场最高价</div>
          </div>
          <div class="tp-pay-box tp-pay-box-batch">
            <div class="tp-pay-title-b">支付方式</div>
            <div class="tp-pay-row-b">
              <div class="tp-pay-mark tp-pay-mark-dark">汇</div>
              <div class="tp-pay-name">汇付钱包</div>
              <div class="tp-pay-hint">（安全便捷,交易更高效）</div>
              <div class="tp-radio"><span class="tp-radio-check">✓</span></div>
            </div>
          </div>
          <div class="tp-footer">
            <div class="tp-total"><span class="tp-total-yen">¥</span><span class="tp-total-num">{{ totalPrice }}</span></div>
            <div class="tp-confirm" @click="onConfirm"><span>确认支付</span></div>
          </div>
        </div>

        <!-- 快捷下单面板（showCreate） -->
        <div v-else-if="type === 'fast'" class="tp-card" :style="{ minHeight: '274px' }">
          <img class="tp-close" src="/static/newbox/common-popup-close.png" @click="close" alt="" />
          <div class="tp-prod-row">
            <div class="tp-cover"><img class="tp-cover-img" :src="goods.cover" alt="" /></div>
            <div class="tp-prod-info">
              <div class="tp-name">{{ goods.name }}</div>
              <div class="tp-tags">
                <span class="tp-tag tp-tag-flux">流通 {{ goods.flow }}份</span>
                <span class="tp-tag tp-tag-limit">限量 {{ goods.issue }}份</span>
              </div>
              <div class="tp-price-line"><span class="tp-price-sym">¥</span><span class="tp-price-val">{{ goods.floor }}</span></div>
            </div>
          </div>
          <div class="tp-pay-section">
            <div class="tp-pay-card">
              <div class="tp-pay-title">支付方式</div>
              <div class="tp-pay-row-b">
                <div class="tp-pay-mark">汇</div>
                <div class="tp-pay-name">汇付钱包</div>
                <div class="tp-pay-hint">（安全便捷,交易更高效）</div>
                <div class="tp-radio"><span class="tp-radio-check">✓</span></div>
              </div>
            </div>
          </div>
          <div class="tp-tip-wrap"><span class="tp-tip">※请不要频繁锁单，否则会触发阶梯禁购规则</span></div>
          <div class="tp-footer">
            <div class="tp-total"><span class="tp-total-yen">¥</span><span class="tp-total-num">{{ goods.floor }}</span></div>
            <div class="tp-confirm" @click="onConfirm"><span>确认支付</span></div>
          </div>
        </div>

        <!-- 立即购买确认面板（orderSubmitPop） -->
        <div v-else class="tp-card" :style="{ minHeight: '247px' }">
          <img class="tp-close" src="/static/newbox/common-popup-close.png" @click="close" alt="" />
          <div class="tp-prod-row">
            <div class="tp-cover"><img class="tp-cover-img" :src="goods.cover" alt="" /></div>
            <div class="tp-prod-info">
              <div class="tp-name">{{ goods.name }}</div>
              <div class="tp-tags">
                <span class="tp-tag tp-tag-flux">流通 {{ goods.flow }}份</span>
                <span class="tp-tag tp-tag-limit">限量 {{ goods.issue }}份</span>
              </div>
              <div class="tp-price-line"><span class="tp-price-sym">¥</span><span class="tp-price-val">{{ goods.price }}</span></div>
            </div>
          </div>
          <div class="tp-pay-section">
            <div class="tp-pay-card tp-pay-card-order">
              <div class="tp-pay-title tp-pay-title-order">支付方式</div>
              <div class="tp-pay-row-b">
                <div class="tp-pay-mark">汇</div>
                <div class="tp-pay-name">汇付</div>
                <div class="tp-pay-hint">（安全便捷,交易更高效）</div>
                <div class="tp-radio"><span class="tp-radio-check">✓</span></div>
              </div>
            </div>
          </div>
          <div class="tp-footer tp-footer-order">
            <div class="tp-total"><span class="tp-total-yen">¥</span><span class="tp-total-num">{{ goods.price }}.00</span></div>
            <div class="tp-confirm" @click="onConfirm"><span>确认支付</span></div>
          </div>
        </div>
      </div>

      <!-- uni.showToast 复刻 -->
      <div v-if="toast" class="tp-toast">{{ toast }}</div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  show: { type: Boolean, default: false },
  // 'batch' 批量下单 | 'fast' 快捷下单 | 'order' 立即购买
  type: { type: String, default: 'order' },
  goods: { type: Object, default: () => ({}) },
  // 立即购买单价（详情页）
  price: { type: String, default: '' }
})
const emit = defineEmits(['close'])

const router = useRouter()
const visible = ref(false)
const shown = ref(false)
const qty = ref(20)
const priceInput = ref('')
const toast = ref('')

const maxPrice = computed(() => props.goods.floor || props.goods.price || '0')
const batchPriceInput = computed(() => priceInput.value || maxPrice.value)
const totalPrice = computed(() => {
  const n = parseInt(qty.value) || 1
  const p = parseFloat(priceInput.value) || parseFloat(maxPrice.value) || 0
  return (n * p).toFixed(2)
})
const goodsPrice = computed(() => props.price || props.goods.floor || '0')

function clampQty () {
  let n = parseInt(qty.value)
  if (!n || n < 1) n = 1
  qty.value = n
}

watch(() => props.show, (v) => {
  if (v) {
    visible.value = true
    qty.value = 20
    priceInput.value = maxPrice.value
    nextTick(() => { requestAnimationFrame(() => { shown.value = true }) })
  } else {
    shown.value = false
    setTimeout(() => { visible.value = false }, 300)
  }
})

function close () {
  emit('close')
}

function onConfirm () {
  // 源站流程：接口成功 → uni.showToast → 1500ms 后跳订单列表
  toast.value = '操作成功'
  setTimeout(() => {
    toast.value = ''
    emit('close')
    router.push('/pages/order/list')
  }, 1500)
}
</script>

<style scoped>
.tp-root { position: fixed; inset: 0; z-index: 10070; }
.tp-mask {
  position: absolute; inset: 0; background: rgba(0, 0, 0, 0.7);
  opacity: 0; transition: opacity 300ms ease-out;
}
.tp-mask-in { opacity: 1; }
.tp-wrap {
  position: absolute; left: 0; right: 0; bottom: 0;
  transform: translateY(100%); transition: transform 300ms ease-out;
  padding: 0 10px calc(16px + env(safe-area-inset-bottom));
  box-sizing: border-box;
}
.tp-wrap-in { transform: translateY(0); }
.tp-card {
  position: relative; width: 370px; background: #fff; border-radius: 20px;
  overflow: hidden; box-sizing: border-box; margin: 0 auto;
}
.tp-close { position: absolute; top: 19px; right: 17px; width: 19px; height: 19px; z-index: 6; cursor: pointer; }

/* 商品行 */
.tp-prod-row { width: 100%; padding: 21px 23px 0; box-sizing: border-box; display: flex; align-items: flex-start; gap: 14px; }
.tp-prod-row-batch { padding-top: 20px; }
.tp-cover { width: 63px; height: 63px; background: #000; border-radius: 13px; overflow: hidden; flex-shrink: 0; }
.tp-cover-img { width: 100%; height: 100%; object-fit: cover; }
.tp-prod-info { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 6px; }
.tp-name { font-size: 13px; font-weight: 600; color: #0b0b0b; line-height: 18px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tp-tags { display: flex; align-items: center; gap: 6px; }
.tp-tag { height: 17px; padding: 0 7px; box-sizing: border-box; border-radius: 8px; display: inline-flex; align-items: center; font-size: 7px; font-weight: 600; line-height: 1; }
.tp-tag-flux { border: 0.5px solid #ffc63c; color: #ffc63c; }
.tp-tag-limit { border: 0.5px solid #d9d9d9; color: #e7e7e8; }
.tp-price-line { display: flex; align-items: flex-end; gap: 3px; }
.tp-price-sym { font-size: 8px; font-weight: 500; color: #ffc63c; line-height: 1.4; }
.tp-price-val { font-size: 14px; font-weight: 700; color: #ffc63c; line-height: 1; }

/* 批量面板专属（尺寸按源站实测） */
.tp-name-batch { font-size: 13px; color: #0b0b0b; line-height: 18px; }
.tp-tags-batch { display: flex; align-items: center; gap: 8px; }
.tp-tag-b { height: 19px; padding: 0 8px; border-radius: 9.5px; display: inline-flex; align-items: center; font-size: 10px; font-weight: 600; line-height: 1; box-sizing: border-box; border: 0.5px solid; }
.tp-tag-b-flux { border-color: #ffc63c; color: #ffc63c; }
.tp-tag-b-limit { border-color: #d9d9d9; color: #a3a3a3; }
.tp-floor-row { font-size: 11px; color: #9a9a9a; }
.tp-floor-price { font-size: 13px; color: #fcc82b; }

/* 统计双盒 */
.tp-stat-row { display: flex; padding: 14px 22px 0; gap: 0; }
.tp-stat-box { width: 163px; height: 76px; background: #f7f7f7; border-radius: 10px; box-sizing: border-box; padding-top: 12px; display: flex; flex-direction: column; align-items: center; }
.tp-stat-label { font-size: 11px; color: #9a9a9a; line-height: 1; }
.tp-creator { display: flex; align-items: center; gap: 5px; margin-top: 9px; }
.tp-creator img { width: 18px; height: 18px; }
.tp-creator span { font-size: 13px; color: #111; }
.tp-stepper { display: flex; align-items: center; gap: 8px; margin-top: 6px; }
.tp-stepper img { width: 22px; height: 22px; cursor: pointer; }
.tp-qty-input { width: 41px; height: 21px; font-size: 15px; color: #111; text-align: center; border: none; outline: none; background: transparent; }

/* 批量购买单价 */
.tp-price-label { padding: 22px 22px 0; font-size: 14px; color: #111; }
.tp-price-row { display: flex; align-items: center; padding: 9px 22px 0; gap: 8px; }
.tp-price-input-box { width: 230px; height: 37px; background: #f4f4f4; border-radius: 8px; display: flex; align-items: center; padding: 0 12px; box-sizing: border-box; gap: 3px; }
.tp-price-yen { font-size: 14px; color: #111; }
.tp-price-input { flex: 1; height: 35px; font-size: 14px; color: #111; border: none; outline: none; background: transparent; }
.tp-max-btn { width: 88px; height: 37px; background: #111; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #fff; cursor: pointer; }

/* 支付方式 */
.tp-pay-section { width: 100%; padding: 17px 22px 0; box-sizing: border-box; }
.tp-pay-card { width: 326px; background: #f9f9f9; border-radius: 10px; padding: 14px 12px 12px; box-sizing: border-box; }
.tp-pay-card-order { background: #f7f7f7; height: 75px; padding: 12px; }
.tp-pay-title { font-size: 14px; font-weight: 700; color: #4a4a4a; line-height: 1.2; }
.tp-pay-title-order { font-weight: 400; color: #111; }
.tp-pay-title-b { font-size: 14px; color: #111; line-height: 1.2; }
.tp-pay-row-b { display: flex; align-items: center; padding: 8px 0 0; gap: 5px; }
.tp-pay-mark { width: 20px; height: 20px; background: #4a7ce0; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; color: #fff; font-weight: 700; flex-shrink: 0; }
.tp-pay-name { font-size: 13px; color: #111; margin-left: 5px; }
.tp-pay-hint { font-size: 10px; color: #a3a3a3; }
.tp-radio { margin-left: auto; width: 18px; height: 18px; background: #ffc63c; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.tp-radio-check { font-size: 10px; color: #fff; font-weight: 700; line-height: 1; }
.tp-pay-box-batch { margin: 12px 22px 0; width: 326px; height: 89px; background: #f7f7f7; border-radius: 10px; padding: 12px; box-sizing: border-box; }
.tp-pay-mark-dark { background: #111; }
.tp-pay-row-b { padding-top: 8px; }

/* 提示 */
.tp-tip-wrap { width: 100%; padding: 10px 22px 0; box-sizing: border-box; }
.tp-tip { font-size: 10px; color: #ff8a00; line-height: 1.3; }

/* 底部条 */
.tp-footer { width: 100%; height: 57px; margin-top: 12px; box-sizing: border-box; background: #f2f2f2; border-radius: 0 0 26px 26px; display: flex; align-items: center; }
.tp-footer-order { margin-top: 16px; }
.tp-total { flex: 1; min-width: 0; margin-left: 22px; display: flex; align-items: flex-end; gap: 2px; }
.tp-total-yen { font-size: 17px; font-weight: 600; color: #000; line-height: 1.2; }
.tp-total-num { font-size: 23px; font-weight: 600; color: #000; line-height: 1; }
.tp-confirm {
  width: 147px; height: 57px; flex-shrink: 0;
  background: url('/static/newbox/common-popup-btn-bg.png') no-repeat center / 100% 100%;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.tp-confirm span { font-size: 15px; color: #fff; font-weight: 600; line-height: 1; }

/* toast（uni.showToast 复刻） */
.tp-toast {
  position: absolute; left: 50%; top: 40%; transform: translate(-50%, -50%);
  background: rgba(17, 17, 17, 0.85); color: #fff; font-size: 14px;
  padding: 10px 18px; border-radius: 8px; z-index: 11000; white-space: nowrap;
}
</style>
