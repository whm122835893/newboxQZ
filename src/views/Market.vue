<template>
  <div class="market-page">
    <PullRefresh mode="lottie" @refresh="onRefresh">
    <!-- 顶部品牌 + 搜索 -->
    <header class="m-header">
      <div class="m-brand">
        <div class="m-brand-name">NewBox</div>
        <div class="m-brand-slogan">购买与寄售数字藏品</div>
      </div>
      <div class="m-search">
        <div class="m-search-box"><span class="m-search-icon"></span><span class="m-search-ph">输入关键字搜索</span></div>
        <div class="m-search-btn"></div>
      </div>
    </header>

    <!-- 板块切换 -->
    <div class="plate-tabs">
      <div class="plate-tab active">
        <div class="plate-name">周年庆典</div>
        <div class="plate-value">219.60</div>
      </div>
      <div class="plate-tab">
        <div class="plate-name">起飞区</div>
        <div class="plate-value">--</div>
      </div>
    </div>

    <!-- 系列标签 -->
    <div class="series-tag">周年庆</div>

    <!-- 排序栏 -->
    <div class="sort-bar">
      <span class="sort-item active">藏品</span>
      <span class="sort-item">成交量<i class="sort-icon"></i></span>
      <span class="sort-item">地板价<i class="sort-icon"></i></span>
      <span class="sort-item">涨跌幅<i class="sort-icon"></i></span>
    </div>

    <!-- 列表 -->
    <div class="goods-list">
      <div class="goods-row" v-for="(item,idx) in goodsList" :key="item.name" @click="goGoods(item)">
        <div class="goods-cover" :style="{backgroundImage:'url('+item.img+')'}"></div>
        <div class="goods-name-col">
          <div class="goods-name-row">
            <span class="goods-name">{{item.name}}</span>
            <span class="goods-fav"></span>
          </div>
        </div>
        <div class="goods-stats">
          <div class="stat-line"><span class="stat-label">发行</span><span class="stat-val">{{item.issue}}</span></div>
          <div class="stat-line"><span class="stat-label">流通</span><span class="stat-val">{{item.flow}}</span></div>
          <div class="stat-line"><span class="stat-label">成交</span><span class="stat-val">{{item.deal}}</span></div>
        </div>
        <div class="goods-price">
          <span class="yen">¥</span><span class="num">{{item.price}}</span>
        </div>
        <div class="goods-change"><i class="change-icon"></i><span>{{item.change}}</span></div>
      </div>
    </div>

    <!-- 底部导航 -->
    <nav class="tabbar">
      <div class="tab-item" @click="goTab('/pages/index/index')">首页</div>
      <div class="tab-item active" @click="goTab('/pages/market/market')">NewBox</div>
      <div class="tab-item" @click="goTab('/pages/compound/task')">活动</div>
      <div class="tab-item" @click="goTab('/pages/notice/notice')">公告</div>
      <div class="tab-item" @click="goTab('/pages/my/my')">我的</div>
    </nav>
    </PullRefresh>
  </div>
</template>

<script setup>
import PullRefresh from '../components/PullRefresh.vue'
// 复刻源站 mescroll 下拉刷新：数据完成后停留 2000ms 收起
const onRefresh = (done) => { done() }
import { useRouter } from 'vue-router'
const router = useRouter()
const goTab = (p) => router.push(p)
// 源站点击藏品跳转 marketGoodsList?id=..&goodsType=2&minPrice=..（实测参数）
const goGoods = (item) => router.push(`/pages/market/marketGoodsList?id=${item.id}&goodsType=2&minPrice=${item.price}`)
const goodsList = [
  { id:865, name:'风雪山神庙', issue:'1000', flow:'816', deal:'0', price:'799', change:'0.00%', img:'/images/market/m1.jpg' },
  { id:862, name:'扬·帆', issue:'1824', flow:'1380', deal:'0', price:'35', change:'0.00%', img:'/images/market/m2.jpg' },
  { id:854, name:'乘风破浪', issue:'5000', flow:'5000', deal:'0', price:'22', change:'0.00%', img:'/images/market/m3.jpg' },
  { id:853, name:'启航', issue:'1500', flow:'638', deal:'0', price:'42', change:'0.00%', img:'/images/market/m4.jpg' },
  { id:766, name:'NewBox...', issue:'1057360', flow:'61725', deal:'52', price:'4', change:'0.00%', img:'/images/market/m5.jpg' }
]
</script>

<style scoped>
.market-page { padding: 0 21px 100px; min-height: 100vh; background:#fff; }
.m-header { display:flex; align-items:flex-start; justify-content:space-between; padding-top:32px; height:70px; }
.m-brand-name { font-size:15px; font-weight:800; color:#5a5a5a; line-height:20px; }
.m-brand-slogan { font-size:7px; color:#b9b9b9; margin-top:1px; }
.m-search { display:flex; align-items:center; gap:7px; margin-top:2px; }
.m-search-box { width:152px; height:31px; background:#f5f5f5; border-radius:6px; display:flex; align-items:center; padding-left:30px; position:relative; }
.m-search-icon { position:absolute; left:11px; width:13px; height:13px; background:url('/images/home/common-search.png') no-repeat center/contain; }
.m-search-ph { font-size:13px; color:#b0b0b0; }
.m-search-btn { width:34px; height:31px; background:#070708; border-radius:8px; position:relative; }
.m-search-btn::after { content:''; position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:17px; height:17px; background:url('/images/home/common-search.png') no-repeat center/contain; }

.plate-tabs { display:flex; gap:8px; margin-top:14px; }
.plate-tab { width:140px; height:63px; border-radius:11px; background:#fafafa; padding:12px 12px; }
.plate-tab.active { background:linear-gradient(135deg,#3a3a3c,#1a1a1c); }
.plate-name { font-size:12px; color:#a4a4a4; }
.plate-tab.active .plate-name { color:#fff; }
.plate-value { font-size:15px; font-weight:600; color:#a4a4a4; margin-top:10px; }
.plate-tab.active .plate-value { color:#fff; }

.series-tag { display:inline-flex; align-items:center; height:24px; padding:0 12px; margin-top:13px; border:1px solid #f0c060; color:#c8912f; font-size:10px; border-radius:12px; }

.sort-bar { display:flex; align-items:center; margin-top:14px; height:20px; }
.sort-item { width:88px; font-size:10px; color:#9e9e9e; display:flex; align-items:center; gap:3px; }
.sort-item.active { color:#333; font-weight:600; }
.sort-icon { display:inline-block; width:6px; height:9px; background:url('/images/market/market-sort.png') no-repeat center/contain; }

.goods-list { margin-top:28px; }
.goods-row { position:relative; height:41px; margin-bottom:20px; }
.goods-cover { position:absolute; left:0; top:0; width:41px; height:41px; border-radius:6px; background-size:cover; background-position:center; }
.goods-name-col { position:absolute; left:49px; top:14px; }
.goods-name-row { display:flex; align-items:center; gap:4px; }
.goods-name { font-size:11px; font-weight:600; color:#333; white-space:nowrap; max-width:78px; overflow:hidden; text-overflow:ellipsis; }
.goods-fav { display:inline-block; width:12px; height:12px; background:url('/images/market/market-unfavorited.png') no-repeat center/contain; }
.goods-stats { position:absolute; left:136px; top:6px; width:70px; }
.stat-line { height:10px; display:flex; align-items:center; }
.stat-label { font-size:8px; color:#9f9f9f; width:18px; }
.stat-val { font-size:8px; color:#343434; }
.goods-price { position:absolute; left:209px; top:10px; display:flex; align-items:baseline; color:#333; }
.goods-price .yen { font-size:9px; }
.goods-price .num { font-size:14px; font-weight:600; margin-left:1px; }
.goods-change { position:absolute; right:0; top:14px; display:flex; align-items:center; gap:2px; color:#eb2a3b; font-size:11px; font-weight:600; }
.change-icon { display:inline-block; width:13px; height:10px; background:url('/images/market/market-up.png') no-repeat center/contain; }

.tabbar { position:fixed; bottom:calc(12px + env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%); width:356px; height:53px; box-sizing:border-box; padding:6px 8px; background:#f8f8f8; border:1px solid #fff; border-radius:31px; box-shadow:0 5px 13px 3px rgba(0,0,0,0.05); display:flex; align-items:center; z-index:100; }
.tab-item { position:relative; flex:1; height:39px; box-sizing:border-box; display:flex; align-items:center; justify-content:center; border-radius:19px; font-size:9px; font-weight:500; color:#8d8d8d; line-height:1; white-space:nowrap; }
.tab-item.active { flex:0 0 auto; padding:0 20px; background:#e9e9e9; font-size:11px; font-weight:800; color:#000; }
</style>
