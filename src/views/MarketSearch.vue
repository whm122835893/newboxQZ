<template>
  <div class="ms-page">
    <!-- 搜索框 -->
    <div class="ms-search-wrap">
      <div class="ms-search-box">
        <span class="ms-placeholder">请输入内容</span>
      </div>
    </div>

    <!-- Tab -->
    <div class="ms-tabs">
      <div class="ms-tab" :class="{ active: tab === 0 }" @click="tab = 0">
        <span>数字藏品</span>
        <div v-if="tab === 0" class="ms-tab-line"></div>
      </div>
      <div class="ms-tab" :class="{ active: tab === 1 }" @click="tab = 1">
        <span>盲盒</span>
        <div v-if="tab === 1" class="ms-tab-line"></div>
      </div>
    </div>

    <!-- 表头 -->
    <div class="ms-thead">
      <span class="ms-th-name">藏品名称</span>
      <span class="ms-th-price">地板价</span>
      <span class="ms-th-deal">成交量</span>
    </div>

    <!-- 列表 -->
    <div class="ms-list">
      <div class="ms-card" v-for="(item, i) in items" :key="i">
        <img class="ms-cover" :src="item.cover" />
        <div class="ms-info">
          <div class="ms-name">{{ item.name }}</div>
          <div class="ms-issue">{{ item.issue }}</div>
        </div>
        <div class="ms-price" :class="{ off: item.off }">{{ item.price }}</div>
        <div class="ms-deal">{{ item.deal }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const tab = ref(0)
const items = [
  { name: '风雪山神庙', issue: '发行1000/流通816', price: '799', deal: '0', cover: '/images/market/ms-fengxue.jpg' },
  { name: '扬·帆', issue: '发行1824/流通1380', price: '35', deal: '0', cover: '/images/market/ms-yangfan.jpg' },
  { name: '1000E卡', issue: '发行80/流通80', price: '已退市', deal: '0', off: true, cover: '/images/market/ms-1000e.jpg' },
  { name: '乘风破浪', issue: '发行5000/流通5000', price: '22', deal: '0', cover: '/images/market/ms-chengfeng.jpg' },
  { name: '启航', issue: '发行1500/流通638', price: '50', deal: '0', cover: '/images/market/ms-qihang.jpg' },
  { name: 'NewBox门票', issue: '发行1057360/流通61725', price: '4', deal: '3', cover: '/images/market/ms-ticket.jpg' },
  { name: '女儿国-国王', issue: '发行225/流通222', price: '已退市', deal: '0', off: true, cover: '/images/market/ms-nverguo.jpg' },
  { name: '2026精灵宝贝', issue: '发行2000/流通2000', price: '30', deal: '0', cover: '/images/market/ms-jingling.jpg' },
  { name: '那年夏天', issue: '发行2025/流通2025', price: '30', deal: '0', cover: '/images/market/ms-9th.jpg' }
]
</script>

<style scoped>
.ms-page { position: relative; width: 100%; min-height: 100vh; background: #f7f7f7; overflow: hidden; padding-bottom: 20px; }

.ms-search-wrap { position: absolute; left: 19px; top: 44px; width: 352px; height: 37px; }
.ms-search-box {
  position: absolute; left: 20px; top: 0; width: 332px; height: 37px;
  background: #f5f5f5; border-radius: 18px;
}
.ms-placeholder {
  position: absolute; left: 36px; top: 6px; font-size: 14px; color: #c0c4cc;
}

.ms-tabs { position: absolute; left: 19px; top: 92px; display: flex; gap: 58px; }
.ms-tab { position: relative; padding-bottom: 6px; }
.ms-tab span { font-size: 15px; color: #5b5b5b; }
.ms-tab.active span { color: #000; }
.ms-tab-line { position: absolute; left: 18px; bottom: 0; width: 24px; height: 3px; background: #0047ff; border-radius: 2px; }

.ms-thead { position: absolute; left: 19px; top: 143px; width: 352px; height: 20px; }
.ms-th-name { position: absolute; left: 0; font-size: 11px; color: #919191; font-weight: 500; }
.ms-th-price { position: absolute; left: 257px; font-size: 11px; color: #919191; font-weight: 500; }
.ms-th-deal { position: absolute; left: 319px; font-size: 11px; color: #919191; font-weight: 500; }

.ms-list { position: absolute; left: 19px; top: 171px; width: 352px; }
.ms-card {
  position: relative; width: 352px; height: 69px; background: #fff;
  border-radius: 12px; margin-bottom: 13.5px;
}
.ms-cover {
  position: absolute; left: 12px; top: 10px; width: 49px; height: 49px;
  border-radius: 8px; object-fit: cover;
}
.ms-info { position: absolute; left: 71px; top: 17px; }
.ms-name { font-size: 13px; color: #0c0c0c; font-weight: 600; line-height: 18px; }
.ms-issue { font-size: 10px; color: #9a9a9a; line-height: 16px; margin-top: 2px; }
.ms-price {
  position: absolute; left: 273px; top: 28px; font-size: 11px;
  color: #323232; font-weight: 600;
}
.ms-price.off { left: 251px; color: #ff3b30; font-size: 13px; font-weight: 400; }
.ms-deal { position: absolute; left: 333px; top: 28px; font-size: 11px; color: #323232; font-weight: 600; }
</style>
