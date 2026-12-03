<template>
  <div class="mgl-page">
    <PullRefresh mode="text" @refresh="onRefresh">
    <!-- 顶部导航 -->
    <div class="mgl-nav">
      <div class="mgl-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
      <div class="mgl-title">{{ goods.name }}</div>
      <div class="mgl-fav"><img src="/images/myCollection/collection-unfavorited.png" /></div>
    </div>

    <!-- 封面区（模糊渐变背景 + 封面图） -->
    <div class="mgl-cover-wrap">
      <div class="mgl-cover-bg" :style="{backgroundImage:'url('+goods.cover+')'}"></div>
      <img class="mgl-cover" :src="goods.cover" />
    </div>

    <!-- 藏品信息 -->
    <div class="mgl-info">
      <div class="mgl-name">{{ goods.name }}</div>
      <div class="mgl-tags">
        <span class="mgl-tag-issue">发行{{goods.issue}}份</span>
        <span class="mgl-tag-circ">流通{{goods.flow}}份</span>
      </div>
      <div class="mgl-floor">
        <div class="mgl-floor-label">地板价</div>
        <div class="mgl-floor-price"><span class="mgl-yen">¥</span><span class="mgl-num">{{goods.floor}}</span></div>
      </div>
    </div>

    <!-- 四个tab -->
    <div class="mgl-tabs">
      <div v-for="(t, i) in tabs" :key="t"
           class="mgl-tab" :class="{ active: tabIndex === i }"
           @click="tabIndex = i">{{ t }}</div>
    </div>

    <!-- 列表内容 -->
    <div class="mgl-list">
      <template v-if="tabIndex === 0">
        <div class="mgl-item" v-for="item in goods.items" :key="item.no" @click="goDetail(item)">
          <div class="mgl-item-main">
            <div class="mgl-item-name">{{ goods.name }} <span class="mgl-item-tag">寄售中</span></div>
            <div class="mgl-item-no">#{{item.no}}</div>
          </div>
          <div class="mgl-item-price">¥ {{item.price}}</div>
          <div class="mgl-item-arrow">›</div>
        </div>
        <div v-if="!goods.items.length" class="mgl-empty">
          <img src="/images/common/common-empty.png" />
        </div>
      </template>
      <div v-else class="mgl-empty">
        <img src="/images/common/common-empty.png" />
      </div>
    </div>

    <!-- 底部按钮 -->
    <div class="mgl-bar">
      <div class="mgl-btn-batch" @click="showBatch = true">批量下单</div>
      <div class="mgl-btn-quick" @click="showFast = true">快捷下单</div>
    </div>
    <!-- 批量下单 / 快捷下单 弹窗（复刻源站 BatchConfirm / showCreate 面板） -->
    <TradePopup :show="showBatch" type="batch" :goods="popupGoods" @close="showBatch = false" />
    <TradePopup :show="showFast" type="fast" :goods="popupGoods" @close="showFast = false" />
    </PullRefresh>
  </div>
</template>

<script setup>
import PullRefresh from '../components/PullRefresh.vue'
// 复刻源站 mescroll 下拉刷新：数据完成后停留 2000ms 收起
const onRefresh = (done) => { done() }
import TradePopup from '../components/TradePopup.vue'
// 批量下单(showBatch)/快捷下单(showFast)：源站 toFastOrder→showCreate、goBatch→showBatch
const showBatch = ref(false)
const showFast = ref(false)
const popupGoods = computed(() => ({
  name: goods.value.name,
  cover: goods.value.cover,
  flow: goods.value.flow,
  issue: goods.value.issue,
  floor: goods.value.floor,
  price: goods.value.floor
}))
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
const router = useRouter()
const route = useRoute()
const goBack = () => router.back()
const tabs = ['寄售列表', '求购列表', '委托列表', '成交记录']
const tabIndex = ref(0)

// 源站实测的5个藏品列表数据（点击市场藏品跳转到此页，按 id 区分）
const goodsData = {
  865: {
    name: '风雪山神庙', issue: '1000', flow: '816', floor: '799',
    cover: '/images/market/goods-865.jpg',
    items: [{ no: '719', price: '799' }]
  },
  855: {
    name: '1000E卡', issue: '80', flow: '80', floor: '1000.00',
    cover: '/images/market/goods-855.jpg',
    items: []
  },
  862: {
    name: '扬·帆', issue: '1824', flow: '1380', floor: '35',
    cover: '/images/market/goods-862.jpg',
    items: [
      {no:'974',price:'35'},{no:'621',price:'39'},{no:'394',price:'59'},{no:'140',price:'60'},{no:'286',price:'60'},
      {no:'423',price:'77'},{no:'522',price:'80'},{no:'496',price:'108'},{no:'1763',price:'142'},{no:'1484',price:'158'},
      {no:'343',price:'178'},{no:'541',price:'180'},{no:'1209',price:'330'},{no:'866',price:'399'},{no:'1135',price:'399'}
    ]
  },
  854: {
    name: '乘风破浪', issue: '5000', flow: '5000', floor: '22',
    cover: '/images/market/goods-854.jpg',
    items: [
      {no:'1814',price:'22'},{no:'402',price:'22'},{no:'3030',price:'22'},{no:'2344',price:'23'},{no:'2989',price:'23'},
      {no:'1624',price:'24'},{no:'863',price:'25'},{no:'2347',price:'25'},{no:'3007',price:'26'},{no:'2550',price:'27'},
      {no:'649',price:'30'},{no:'510',price:'52'},{no:'648',price:'88'},{no:'4014',price:'200'},{no:'2121',price:'200'}
    ]
  },
  853: {
    name: '启航', issue: '1500', flow: '638', floor: '42',
    cover: '/images/market/goods-853.jpg',
    items: [
      {no:'944',price:'42'},{no:'722',price:'48'},{no:'1415',price:'50'},{no:'1498',price:'55'},{no:'1116',price:'55'},
      {no:'1476',price:'88'},{no:'936',price:'150'},{no:'1226',price:'399'},{no:'90',price:'400'},{no:'724',price:'400'},
      {no:'333',price:'478'},{no:'138',price:'480'},{no:'1077',price:'488'},{no:'412',price:'599'},{no:'790',price:'645'}
    ]
  },
  766: {
    name: 'NewBox门票', issue: '1057360', flow: '61725', floor: '4',
    cover: '/images/market/goods-766.jpg',
    items: [
      {no:'707416',price:'4'},{no:'897140',price:'4'},{no:'783990',price:'4'},{no:'484731',price:'4'},{no:'272520',price:'4'},
      {no:'675845',price:'4'},{no:'318240',price:'4'},{no:'598708',price:'4'},{no:'288010',price:'4'},{no:'2360',price:'4'},
      {no:'261514',price:'4'},{no:'755513',price:'4'},{no:'3826',price:'4'},{no:'60185',price:'4'},{no:'724969',price:'4'}
    ]
  }
}
const goods = computed(() => goodsData[route.query.id] || goodsData[865])
// 点击寄售条目 → 寄售详情页，携带藏品数据（源站跳 /pages/market/detail?id=..）
const goDetail = (item) => {
  const g = goods.value
  router.push({
    path: '/pages/market/detail',
    query: {
      id: item.no,
      name: g.name,
      cover: g.cover,
      price: item.price,
      issue: g.issue,
      no: '#' + item.no,
      album: g.name === '风雪山神庙' ? '周年庆' : '周年庆',
      contract: 'wKqOyi****',
      cert: '1600695'
    }
  })
}
</script>

<style scoped>
.mgl-page { position: relative; width: 100%; min-height: 100vh; background: #fff; overflow: hidden; padding-bottom: 60px; }

/* 顶部导航：透明覆盖在封面渐变上 */
.mgl-nav { position: relative; height: 45px; margin-top: 0; z-index: 3; }
.mgl-back { position: absolute; left: 13px; top: 15px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; }
.mgl-back img { width: 8px; height: 14px; }
.mgl-title { position: absolute; left: 50%; transform: translateX(-50%); top: 11px; font-size: 16px; font-weight: 700; color: #111; line-height: 22px; white-space: nowrap; }
.mgl-fav { position: absolute; right: 13px; top: 10px; width: 20px; height: 20px; }
.mgl-fav img { width: 20px; height: 20px; }

/* 封面区：模糊渐变背景 */
.mgl-cover-wrap { position: relative; height: 281px; margin-top: -45px; padding-top: 45px; overflow: hidden; }
.mgl-cover-bg {
  position: absolute; left: -20px; top: -20px; width: 430px; height: 300px;
  background: url('/images/market/ms-fengxue.jpg') 50% 30%/cover no-repeat;
  filter: blur(24px) saturate(0.7); opacity: 0.55;
}
.mgl-cover-bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.5) 55%, #fff 100%); }
.mgl-cover {
  position: absolute; left: 109px; top: 80px; width: 172px; height: 172px;
  border-radius: 14px; object-fit: cover;
  box-shadow: 0 4px 16px rgba(0,0,0,0.18);
}

/* 藏品信息 */
.mgl-info { position: relative; height: 60px; margin-top: 0; }
.mgl-name { position: absolute; left: 18px; top: 0; font-size: 16px; font-weight: 600; color: #000; line-height: 22px; }
.mgl-tags { position: absolute; left: 18px; top: 33px; display: flex; gap: 6px; }
.mgl-tag-issue, .mgl-tag-circ {
  display: inline-flex; align-items: center; height: 14px; padding: 0 6px;
  border-radius: 3px; font-size: 8px; line-height: 14px;
}
.mgl-tag-issue { background: #3d3d3d; color: #fff; }
.mgl-tag-circ { background: #f2f2f2; color: #9a9a9a; }
.mgl-floor { position: absolute; right: 18px; top: 6px; text-align: right; }
.mgl-floor-label { font-size: 10px; color: #8c8c8c; line-height: 13px; }
.mgl-floor-price { margin-top: 4px; color: #111; }
.mgl-yen { font-size: 10px; }
.mgl-num { font-size: 14px; font-weight: 600; }

/* 四个tab */
.mgl-tabs { position: relative; height: 40px; margin-top: 6px; display: flex; align-items: flex-start; border-bottom: 1px solid #f0f0f0; }
.mgl-tab { position: relative; width: 78px; text-align: center; font-size: 14px; color: #8c8c8c; line-height: 19px; cursor: pointer; margin-top: 2px; }
.mgl-tab.active { color: #111; font-weight: 600; }
.mgl-tab.active::after { content: ''; position: absolute; left: 50%; transform: translateX(-50%); bottom: -6px; width: 22px; height: 3px; background: #ffc525; border-radius: 2px; }

/* 列表内容 */
.mgl-list { position: relative; min-height: 400px; }
.mgl-item {
  position: relative; height: 69px; margin: 12px 18px 0; padding: 12px 14px; box-sizing: border-box;
  background: #f7f7f7; border-radius: 10px; display: flex; align-items: center;
}
.mgl-item-thumb { width: 36px; height: 36px; border-radius: 5px; overflow: hidden; flex: none; }
.mgl-item-thumb img { width: 100%; height: 100%; object-fit: cover; }
.mgl-item-main { margin-left: 8px; flex: 1; }
.mgl-item-name { font-size: 11px; font-weight: 500; color: #000; line-height: 15px; }
.mgl-item-tag { display: inline-block; margin-left: 4px; padding: 0 4px; height: 13px; line-height: 13px; border-radius: 3px; background: #e5e5e5; color: #8c8c8c; font-size: 8px; font-weight: 400; }
.mgl-item-no { margin-top: 4px; font-size: 9px; font-weight: 600; color: #000; }
.mgl-item-price { font-size: 14px; font-weight: 600; color: #000; margin-right: 8px; }
.mgl-item-arrow { font-size: 18px; color: #999; }
.mgl-empty { position: relative; height: 300px; }
.mgl-empty img { position: absolute; left: 147px; top: 90px; width: 97px; height: 96px; }

/* 底部按钮 */
.mgl-bar { position: fixed; left: 0; bottom: 0; width: 100%; height: 60px; background: #fff; display: flex; align-items: center; gap: 10px; padding: 0 18px; box-sizing: border-box; box-shadow: 0 -1px 6px rgba(0,0,0,0.05); z-index: 10; }
.mgl-btn-batch, .mgl-btn-quick { flex: 1; height: 40px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #111; }
.mgl-btn-batch { background: #f2f2f2; }
.mgl-btn-quick { background: #ffc525; }
</style>
