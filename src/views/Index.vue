<template>
  <div class="index-page">
    <PullRefresh mode="lottie" @refresh="onRefresh">
    <!-- 顶部品牌 + 搜索 -->
    <header class="index-header">
      <div class="brand">
        <div class="brand-name">NewBox</div>
        <div class="brand-slogan">准备好探索数字艺术的魅力了吗？</div>
      </div>
      <div class="header-right">
        <div class="search-box">
          <span class="search-icon"></span>
          <span class="search-placeholder">输入关键词搜索</span>
        </div>
        <div class="search-btn"></div>
      </div>
    </header>

    <!-- Banner -->
    <div class="banner" @click="goLogin"></div>

    <!-- 平台公告 -->
    <div class="notice-bar">
      <span class="notice-icon iconfont">&#xE670;</span>
      <span class="notice-label">平台公告</span>
      <span class="notice-divider"></span>
      <span class="notice-text">【典藏焕价】风雪山神庙｜藏品限价上调公告</span>
    </div>

    <!-- 三宫格快捷入口 -->
    <div class="quick-grid">
      <div class="quick-card" @click="goMarket">
        <div class="quick-icon icon-market"></div>
        <div class="quick-title">市场</div>
        <div class="quick-sub">板块涨跌 一览无余</div>
        <div class="quick-arrow"></div>
      </div>
      <div class="quick-card" @click="goHot">
        <div class="quick-icon icon-hot"></div>
        <div class="quick-title">今日热榜</div>
        <div class="quick-sub">人气藏品 24小时更新</div>
        <div class="quick-arrow"></div>
      </div>
      <div class="quick-card" @click="goInvite">
        <div class="quick-icon icon-invite"></div>
        <div class="quick-title">邀请好友</div>
        <div class="quick-sub">邀请好友 赢取奖励</div>
        <div class="quick-arrow"></div>
      </div>
    </div>

    <!-- 发展趋势 -->
    <div class="trend-block">
      <div class="trend-head">
        <span class="trend-title">发展趋势</span>
        <span class="trend-more" @click="goHotList"><i class="hot-icon"></i>热门榜 ›</span>
      </div>
      <div class="trend-list">
        <div class="trend-item" v-for="item in trendList" :key="item.name" @click="goTrend(item)">
          <div class="trend-img" :style="{backgroundImage:'url('+item.img+')'}"></div>
          <div class="trend-info">
            <div class="trend-name">{{item.name}}</div>
            <div class="trend-vol">交易量{{item.vol}}</div>
            <div class="trend-change" :class="item.down?'down':(item.change==='--'?'flat':'')">{{item.change}}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 发售记录 -->
    <div class="sale-section">
      <div class="sale-head">
        <span class="sale-title">发售记录</span>
        <span class="sale-sub">精选优质数字藏品</span>
      </div>
      <div class="sale-list">
        <div class="sale-card" @click="goCollection">
          <div class="sale-cover" :style="{backgroundImage:'url('+saleItem.img+')'}">
            <span class="sale-tag">在售</span>
            <span class="sale-price"><i>¥</i><b>{{saleItem.price}}</b><em>/份</em></span>
          </div>
          <div class="sale-body">
            <div class="sale-name">{{saleItem.name}}</div>
            <div class="sale-enter"><span class="sale-enter-icon"></span></div>
            <div class="sale-issue">发行 {{saleItem.issue}}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部导航 -->
    <nav class="tabbar">
      <div class="tab-item active">NewBox</div>
      <div class="tab-item" @click="goMarket">市场</div>
      <div class="tab-item" @click="goActivity">活动</div>
      <div class="tab-item" @click="goNotice">公告</div>
      <div class="tab-item" @click="goMy">我的</div>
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

// 数据来自原站真实接口侦查
const trendList = [
  { id: 865, minPrice: 799, name: '风雪山神庙', vol: '0', change: '--', down: false, img: '/images/home/hot1.jpg' },
  { id: 862, minPrice: 35, name: '扬·帆', vol: '9', change: '▼-90.3%', down: true, img: '/images/home/hot2.jpg' },
  { id: 855, minPrice: '1000.00', name: '1000E卡', vol: '0', change: '--', down: false, img: '/images/home/hot3.jpg' }
]
const saleItem = {
  name: 'Nboxer',
  price: '19.90',
  issue: '100000',
  img: '/images/home/product-nboxer.jpg'
}

// 点击跳转（后续页面复刻后接入真实路由）
const goLogin = () => router.push('/pages/login/login')
const goMarket = () => router.push('/pages/market/market')
const goHot = () => router.push('/pages/leaderboard/leaderboard')
const goHotList = () => router.push('/pages/leaderboard/hotList')
// 趋势藏品点击（源站 toTrendItem：goods_type==1 跳详情，否则跳寄售列表）
const goTrend = (item) => router.push({
  path: '/pages/market/marketGoodsList',
  query: { id: item.id, goodsType: 2, minPrice: item.minPrice }
})
const goInvite = () => router.push('/pages/invitation/invitation')
const goCollection = () => router.push('/pages/product/collection?id=861&batch_id=50')
const goActivity = () => router.push('/pages/compound/task')
const goNotice = () => router.push('/pages/notice/notice')
const goMy = () => router.push('/pages/my/my')
</script>

<style scoped>
.index-page {
  padding: 0 13px 100px;
  min-height: 100vh;
  background: #f7f7f7;
}

/* 顶部 */
.index-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding-top: 30px;
  height: 66px;
}
.brand-name {
  font-size: 15px;
  font-weight: 800;
  color: #5a5a5a;
  letter-spacing: -0.5px;
  line-height: 20px;
}
.brand-slogan {
  font-size: 7px;
  color: #b9b9b9;
  margin-top: 1px;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 1px;
}
.search-box {
  width: 152px;
  height: 31px;
  background: #f0f0f0;
  border-radius: 6px;
  display: flex;
  align-items: center;
  padding-left: 30px;
  position: relative;
}
.search-icon {
  position: absolute;
  left: 11px;
  width: 13px;
  height: 13px;
  background-image: url('/images/home/common-search.png');
  background-size: contain;
  background-repeat: no-repeat;
}
.search-placeholder {
  font-size: 15px;
  color: #4a4a4a;
}
.search-btn {
  width: 34px;
  height: 31px;
  background: #070708;
  border-radius: 8px;
  position: relative;
}
.search-btn::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%,-50%);
  width: 17px;
  height: 17px;
  background: url('/images/home/common-search.png') no-repeat center/contain;
}

/* Banner */
.banner {
  width: 364px;
  height: 162px;
  margin-top: 16px;
  background-image: url('/images/home/banner.png');
  background-size: cover;
  background-position: center;
  background-color: #fff;
  border-radius: 10px;
}

/* 公告条 */
.notice-bar {
  margin-top: 16px;
  height: 36px;
  background: #fff;
  border-radius: 11px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  overflow: hidden;
}
.notice-icon {
  font-size: 13px;
  color: #000;
  flex-shrink: 0;
  line-height: 1;
}
.notice-label {
  font-size: 10px;
  font-weight: 600;
  color: #000;
  margin-left: 6px;
  flex-shrink: 0;
}
.notice-divider {
  width: 1px;
  height: 10px;
  background: #d8d8d8;
  margin: 0 8px;
  flex-shrink: 0;
}
.notice-text {
  font-size: 10px;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 三宫格 */
.quick-grid {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}
.quick-card {
  width: 116px;
  height: 80px;
  background: #fff;
  border-radius: 9px;
  padding: 8px 14px 11px;
  position: relative;
}
.quick-icon {
  width: 20px;
  height: 20px;
  margin-bottom: 6px;
}
.icon-market { background: url('/images/home/home-market.png') no-repeat center/contain; }
.icon-hot { background: url('/images/home/home-today-hot.png') no-repeat center/contain; }
.icon-invite { background: url('/images/home/home-digital-native.png') no-repeat center/contain; }
.quick-title {
  font-size: 10px;
  font-weight: 600;
  color: #2d2b2e;
}
.quick-sub {
  font-size: 7px;
  color: #aaa;
  margin-top: 2px;
  white-space: nowrap;
}
.quick-arrow {
  position: absolute;
  right: 12px;
  bottom: 12px;
  width: 10px;
  height: 10px;
  background: url('/images/home/home-right-arrow.png') no-repeat center/contain;
}

/* 发展趋势 */
.trend-block {
  margin-top: 10px;
  height: 98px;
  background: #fff;
  border-radius: 8px;
  padding: 0 14px;
}
.trend-head {
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.trend-title {
  font-size: 13px;
  font-weight: 600;
  color: #182125;
}
.trend-more {
  font-size: 8px;
  color: #838383;
  display: flex;
  align-items: center;
  gap: 3px;
}
.hot-icon {
  display: inline-block;
  width: 11px;
  height: 11px;
  background: url('/images/home/home-hot-list.png') no-repeat center/contain;
  font-style: normal;
}
.trend-list {
  display: flex;
  gap: 5px;
}
.trend-item {
  flex: 1;
  display: flex;
  gap: 5px;
  min-width: 0;
}
.trend-img {
  width: 44px;
  height: 44px;
  border-radius: 6px;
  background-size: cover;
  background-position: center;
  flex-shrink: 0;
}
.trend-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.trend-name {
  font-size: 10px;
  font-weight: 600;
  color: #181c21;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.trend-vol {
  font-size: 8px;
  color: #999;
  margin-top: 2px;
  white-space: nowrap;
}
.trend-change {
  font-size: 9px;
  color: #e60012;
  margin-top: 2px;
  white-space: nowrap;
}
.trend-change.down {
  color: #0aa96a;
}
.trend-change.flat {
  color: #b0b0b0;
}

/* 发售记录 */
.sale-section {
  margin-top: 19px;
}
.sale-head {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 17px;
}
.sale-title {
  font-size: 14px;
  color: #000;
  font-weight: 400;
}
.sale-sub {
  font-size: 8px;
  color: #aeafaf;
}
.sale-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 364px;
  margin-top: 16px;
  padding-top: 6px;
}
.sale-card {
  width: 176px;
  background: #fff;
  border-radius: 11px;
  padding: 7px;
}
.sale-cover {
  width: 162px;
  height: 162px;
  border-radius: 8px;
  background-size: cover;
  background-position: center;
  position: relative;
}
.sale-tag {
  position: absolute;
  top: 7px;
  left: 7px;
  height: 19px;
  display: inline-flex;
  align-items: center;
  padding: 0 9px;
  font-size: 8px;
  color: #ececec;
  background: rgba(69,69,69,0.9);
  border-radius: 9px;
}
.sale-price {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 74px;
  height: 21px;
  padding: 0;
  display: flex;
  align-items: flex-end;
  color: #ffc53d;
  line-height: 1;
  background: #fff;
  border-radius: 24px 0 0 0;
}
.sale-price::before {
  content: '';
  position: absolute;
  left: -9px;
  bottom: 0;
  width: 9px;
  height: 9px;
  background: radial-gradient(circle at 0 0, transparent 9px, #fff 9px);
}
.sale-price::after {
  content: '';
  position: absolute;
  right: 0;
  top: -9px;
  width: 9px;
  height: 9px;
  background: radial-gradient(circle at 0 0, transparent 9px, #fff 9px);
}
.sale-price i {
  position: absolute;
  left: 14px;
  top: 8px;
  font-size: 8px;
  font-style: normal;
  line-height: 10px;
}
.sale-price b {
  position: absolute;
  left: 19px;
  top: 4px;
  font-size: 14px;
  font-weight: 800;
  line-height: 14px;
}
.sale-price em {
  position: absolute;
  left: 57px;
  top: 8px;
  font-size: 8px;
  font-style: normal;
  font-weight: 400;
  color: #b0b0b0;
  line-height: 10px;
}
.sale-body {
  padding: 8px 0 0;
  position: relative;
  min-height: 55px;
}
.sale-name {
  font-size: 12px;
  font-weight: 600;
  color: #101010;
  line-height: 14px;
  padding-left: 0;
}
.sale-enter {
  position: absolute;
  right: 0;
  top: 7px;
  width: 24px;
  height: 24px;
  border-radius: 8px;
  background: #070708;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sale-enter-icon {
  display: inline-block;
  width: 5px;
  height: 7px;
  background: url('/images/home/home-right-nav.png') no-repeat center/contain;
}
.sale-issue {
  display: inline-flex;
  align-items: center;
  height: 13px;
  padding: 0 6px;
  margin-top: 5px;
  font-size: 8px;
  font-weight: 500;
  color: #a0a0a0;
  border: 1px solid #ededed;
  border-radius: 6px;
}

/* 底部导航 */
.tabbar { position:fixed; bottom:calc(12px + env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%); width:356px; height:53px; box-sizing:border-box; padding:6px 8px; background:#f8f8f8; border:1px solid #fff; border-radius:31px; box-shadow:0 5px 13px 3px rgba(0,0,0,0.05); display:flex; align-items:center; z-index:100; }
.tab-item { position:relative; flex:1; height:39px; box-sizing:border-box; display:flex; align-items:center; justify-content:center; border-radius:19px; font-size:9px; font-weight:500; color:#8d8d8d; line-height:1; white-space:nowrap; }
.tab-item.active { flex:0 0 auto; padding:0 20px; background:#e9e9e9; font-size:11px; font-weight:800; color:#000; }
</style>
