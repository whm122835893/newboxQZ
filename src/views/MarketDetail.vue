<template>
  <div class="md-page">
    <!-- 顶部黑色区（product-bg.png 背景） -->
    <div class="md-dark">
      <!-- navbar -->
      <div class="md-nav">
        <img class="md-back" src="/images/common/back_btn.png" @click="goBack" alt="" />
        <span class="md-title">寄售详情</span>
      </div>
      <!-- 大图：外框图 collection-detail-bg.png 包着实际图 -->
      <div class="md-hero-frame"><img class="md-hero" :src="data.cover" alt="" /></div>
      <!-- 信息区背景图 collection-info-bg.png -->
      <div class="md-info-bg">
        <div class="md-thumb-row">
          <div class="md-thumb-frame"><img :src="data.cover" alt="" /></div>
          <div class="md-thumb-info">
            <div class="md-thumb-name">{{ data.name }}</div>
            <div class="md-thumb-price"><span class="md-yen">¥</span><span class="md-num">{{ data.price }}</span></div>
            <div class="md-thumb-limit">限量{{ data.issue }}份</div>
          </div>
        </div>
        <!-- 信息表格 -->
        <div class="md-table">
          <div class="md-row"><span class="md-k">藏品编号</span><span class="md-v">{{ data.no }}</span></div>
          <div class="md-row"><span class="md-k">所属专辑</span><span class="md-v">{{ data.album }}</span></div>
          <div class="md-row"><span class="md-k">合约地址</span><span class="md-v">{{ data.contract }}</span></div>
          <div class="md-row"><span class="md-k">认证标识</span><span class="md-v">{{ data.cert }}</span></div>
        </div>
      </div>
    </div>

    <!-- 创作者卡片 -->
    <div class="md-card md-creator">
      <span class="md-watermark">NewBox</span>
      <div class="md-card-title">创作者</div>
      <img class="md-creator-logo" src="/static/logo/logo.png" alt="" />
      <div class="md-creator-name">NewBox</div>
    </div>

    <!-- 购买须知卡片 -->
    <div class="md-card md-notice">
      <span class="md-watermark">NewBox</span>
      <div class="md-card-title">购买须知</div>
      <div class="md-notice-text">数字藏品为虚拟数字商品，而非实物，仅限实名认证为年满18周岁，并小于60周岁的中国大陆用户购买。数字藏品的版权由发行方或原创者拥有，除另行取得版权拥有者书面同意外，用户不得将数字藏品用于任何商业用途。本商品一经售出，不支持退换请勿对数字藏品进行炒作、场外交易、欺诈，或以任何其他非法方式进行使用。</div>
    </div>

    <!-- 底部购买栏 -->
    <div class="md-bar">
      <div class="md-bar-price">
        <div class="md-bar-num"><span class="md-bar-yen">¥</span>{{ data.price }}</div>
        <div class="md-bar-label">寄售价格</div>
      </div>
      <div class="md-buy-btn" @click="showOrderPop = true">立即购买</div>
    </div>
    <!-- 立即购买确认弹窗（复刻源站 orderSubmitPop） -->
    <TradePopup :show="showOrderPop" type="order" :goods="orderGoods" :price="String(data.price)" @close="showOrderPop = false" />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import TradePopup from '../components/TradePopup.vue'
const router = useRouter()
const route = useRoute()
const goBack = () => router.back()
// 立即购买 → 源站 submitOrder：show=true 打开 orderSubmitPop
const showOrderPop = ref(false)
const orderGoods = computed(() => ({
  name: data.value.name,
  cover: data.value.cover,
  flow: '816',
  issue: data.value.issue,
  price: data.value.price
}))

const data = computed(() => ({
  name: route.query.name || '风雪山神庙',
  cover: route.query.cover || '/images/market/goods-865.jpg',
  price: route.query.price || '799',
  issue: route.query.issue || '1000',
  no: route.query.no || '719',
  album: route.query.album || '周年庆',
  contract: route.query.contract || 'wKqOyi****',
  cert: route.query.cert || '1600695'
}))
</script>

<style scoped>
.md-page { position: relative; width: 100%; min-height: 100vh; background: #fff; padding-bottom: 80px; }
.md-dark { position: relative; width: 100%; height: 615px; background: #000 url('/static/newbox/product-bg.png') center top/100% no-repeat; }
.md-nav { position: relative; height: 44px; }
.md-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; cursor: pointer; }
.md-title { position: absolute; left: 50%; transform: translateX(-50%); top: 11px; font-size: 16px; font-weight: 700; color: #fff; line-height: 22px; white-space: nowrap; }

.md-hero-frame { position: absolute; left: 90px; top: 78px; width: 210px; height: 210px; border-radius: 29px; padding: 4px; background: url('/static/newbox/collection-detail-bg.png') center/100% 100% no-repeat; box-sizing: border-box; }
.md-hero { width: 100%; height: 100%; object-fit: cover; border-radius: 24px; }

.md-info-bg { position: absolute; left: 0; top: 312px; width: 390px; height: 303px; padding-bottom: 24px; background: url('/static/newbox/collection-info-bg.png') center top/100% 616px no-repeat; }
.md-thumb-row { position: relative; padding: 18px 21px 0; height: 107px; box-sizing: border-box; }
.md-thumb-frame { position: absolute; left: 21px; top: 18px; width: 89px; height: 89px; border-radius: 12px; overflow: hidden; background: #111; }
.md-thumb-frame img { width: 100%; height: 100%; object-fit: cover; }
.md-thumb-info { position: absolute; left: 126px; top: 18px; width: 243px; height: 89px; }
.md-thumb-name { position: absolute; left: 0; top: 38px; font-size: 16px; color: #fff; line-height: 22px; }
.md-thumb-price { position: absolute; left: 195px; top: 36px; color: #fcc337; line-height: 1; }
.md-thumb-price .md-yen { font-size: 12px; }
.md-thumb-price .md-num { font-size: 20px; margin-left: 3px; }
.md-thumb-limit { position: absolute; left: 0; top: 73px; height: 16px; padding: 0 6px; border-radius: 4px; background: rgba(255,255,255,0.18); color: #d5d5d5; font-size: 10px; line-height: 16px; white-space: nowrap; }

.md-table { position: absolute; left: 21px; top: 127px; width: 348px; }
.md-row { position: relative; height: 37px; }
.md-k { position: absolute; left: 12px; top: 10px; font-size: 12px; color: #d5d5d5; line-height: 16px; }
.md-v { position: absolute; right: 12px; top: 10px; font-size: 12px; color: #fff; line-height: 16px; text-align: right; }

.md-card { position: relative; margin: 20px 17.5px 0; width: 355px; box-sizing: border-box; background: #fff; border-radius: 16px; overflow: hidden; }
.md-creator { height: 141px; }
.md-notice { height: 190px; margin-top: 9px; }
.md-watermark { position: absolute; left: 20px; top: 6px; font-size: 26px; color: rgba(104,104,104,0.08); line-height: 34px; white-space: nowrap; pointer-events: none; }
.md-card-title { position: absolute; left: 14px; top: 28px; font-size: 16px; color: #2d2d2d; line-height: 22px; z-index: 1; }
.md-creator-logo { position: absolute; left: 31.5px; top: 62px; width: 63px; height: 63px; }
.md-creator-name { position: absolute; left: 104.5px; top: 62px; font-size: 11px; color: #2d2d2d; line-height: 14px; }
.md-notice-text { position: absolute; left: 14px; top: 64px; width: 321px; font-size: 11px; font-weight: 300; color: #696969; line-height: 18px; }

.md-bar { position: fixed; left: 0; bottom: 0; width: 100%; height: 70px; background: #fff; display: flex; align-items: center; box-shadow: 0 -1px 6px rgba(0,0,0,0.05); z-index: 20; }
.md-bar-price { position: absolute; left: 16px; top: 14px; }
.md-bar-num { font-size: 20px; color: #111; line-height: 27px; }
.md-bar-yen { font-size: 11px; }
.md-bar-label { font-size: 11px; color: #8c8c8c; line-height: 14px; }
.md-buy-btn { position: absolute; left: 75.4px; top: 13px; width: 298.6px; height: 45px; line-height: 45px; text-align: center; background: #fcc82b; border-radius: 8px; font-size: 15px; color: #111; }
</style>
