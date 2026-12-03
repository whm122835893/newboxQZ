<template>
  <div class="act-page">
    <PullRefresh mode="lottie" @refresh="onRefresh">
    <!-- 顶部 -->
    <header class="a-header">
      <div class="a-brand">
        <div class="a-brand-name">NewBox</div>
        <div class="a-brand-slogan">NewBox精选活动</div>
      </div>
      <div class="a-search">
        <div class="a-search-box"><span class="a-search-icon"></span><span class="a-search-ph">输入关键词搜索</span></div>
        <div class="a-search-btn"></div>
      </div>
    </header>

    <!-- Banner -->
    <div class="a-banner"></div>

    <!-- 四个功能入口 -->
    <div class="entry-grid">
      <div class="entry-card entry-checkin" @click="goSign">
        <div class="entry-text">
          <div class="entry-title">签到活动</div>
          <div class="entry-desc">签到领取您的专属好礼</div>
        </div>
      </div>
      <div class="entry-card entry-compose" @click="goCompound">
        <div class="entry-text">
          <div class="entry-title">合成活动</div>
          <div class="entry-desc">点击查看热门合成活动</div>
        </div>
      </div>
      <div class="entry-card entry-points" @click="goShop">
        <div class="entry-text">
          <div class="entry-title">积分商城</div>
          <div class="entry-desc">积分兑换您心仪的商品</div>
        </div>
      </div>
      <div class="entry-card entry-lottery" @click="goLottery">
        <div class="entry-text">
          <div class="entry-title">抽奖活动</div>
          <div class="entry-desc">专属好礼等你来拿</div>
        </div>
      </div>
    </div>

    <!-- 精彩活动 -->
    <div class="hot-section">
      <div class="hot-title">精彩活动</div>
      <div class="hot-list">
        <div class="hot-item" v-for="item in hotList" :key="item.title">
          <div class="hot-cover" :style="{backgroundImage:'url('+item.img+')'}"></div>
          <div class="hot-content">
            <div class="hot-time">{{item.time}}</div>
            <div class="hot-name">{{item.title}}</div>
            <div class="hot-btn" :class="item.ended?'ended':''">{{item.btn}}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部导航 -->
    <nav class="tabbar">
      <div class="tab-item" @click="goTab('/pages/index/index')">首页</div>
      <div class="tab-item" @click="goTab('/pages/market/market')">市场</div>
      <div class="tab-item active" @click="goTab('/pages/compound/task')">NewBox</div>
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
const hotList = [
  { time:'2026/9/23 21:42 - 2026/12/31 21:42', title:'《NewBox补救》常驻通道', btn:'参与活动', ended:false, img:'/images/activity/act1.jpg' },
  { time:'2026/11/11 10:00 - 2026/11/11 17:00', title:'《风雪山神庙》合成通道', btn:'活动结束', ended:true, img:'/images/activity/act2.jpg' },
  { time:'2026/11/11 12:30 - 2026/11/11 13:00', title:'《NewBox初级藏宝令》合成通道', btn:'活动结束', ended:true, img:'/images/activity/act3.jpg' },
  { time:'2026/11/11 13:00 - 2026/11/11 13:30', title:'《启航》专属主题活动', btn:'活动结束', ended:true, img:'/images/activity/act4.jpg' }
]
const goSign = () => router.push('/pages/sign/index')
const goCompound = () => router.push('/pages/compound/compound')
const goShop = () => router.push('/pages/shop/shop')
const goLottery = () => router.push('/pages/lottery/lottery')
</script>

<style scoped>
.act-page { padding: 0 16px 100px; min-height:100vh; background:#fff; }
.a-header { display:flex; align-items:flex-start; justify-content:space-between; padding-top:38px; height:64px; }
.a-brand-name { font-size:15px; font-weight:800; color:#5a5a5a; line-height:20px; }
.a-brand-slogan { font-size:7px; color:#b9b9b9; }
.a-search { display:flex; gap:7px; margin-top:2px; }
.a-search-box { width:152px; height:31px; background:#f5f5f5; border-radius:6px; display:flex; align-items:center; padding-left:30px; position:relative; }
.a-search-icon { position:absolute; left:11px; width:13px; height:13px; background:url('/images/home/common-search.png') no-repeat center/contain; }
.a-search-ph { font-size:13px; color:#b0b0b0; }
.a-search-btn { width:34px; height:31px; background:#070708; border-radius:8px; position:relative; }
.a-search-btn::after { content:''; position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:17px; height:17px; background:url('/images/home/common-search.png') no-repeat center/contain; }

.a-banner { width:100%; height:162px; margin-top:12px; background:url('/images/home/banner.png') no-repeat center/cover; border-radius:10px; }

.entry-grid { display:grid; grid-template-columns:1fr 1fr; gap:11px; margin-top:20px; }
.entry-card { height:87px; border-radius:10px; background-color:#fafafa; background-size:cover; background-position:right center; background-repeat:no-repeat; padding:12px; }
.entry-checkin { background-image:url('/images/activity/entry-checkin.png'); }
.entry-compose { background-image:url('/images/activity/entry-compose.png'); }
.entry-points { background-image:url('/images/activity/entry-points.png'); }
.entry-lottery { background-image:url('/images/activity/entry-lottery.png'); }
.entry-text { max-width:105px; }
.entry-title { font-size:12px; font-weight:600; color:#111; }
.entry-desc { font-size:8px; color:#a0a0a0; margin-top:6px; white-space:nowrap; }

.hot-section { margin-top:24px; }
.hot-title { font-size:14px; color:#111; }
.hot-list { margin-top:14px; }
.hot-item { display:flex; gap:11px; margin-bottom:22px; }
.hot-cover { width:88px; height:88px; border-radius:8px; background-size:cover; background-position:center; flex-shrink:0; }
.hot-content { flex:1; min-width:0; position:relative; background:#fff; border-radius:8px; overflow:hidden; }
.hot-time { display:block; font-size:8px; color:#767676; background:#f7f7f7; padding:6px 8px; white-space:nowrap; }
.hot-name { font-size:15px; color:#343434; margin:20px 0 0 6px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:147px; }
.hot-btn { position:absolute; right:0; bottom:20px; font-size:9px; color:#000; border:1px solid #d0d0d0; border-radius:14px; padding:6px 10px; background:#fff; white-space:nowrap; }
.hot-btn.ended { color:#b0b0b0; background:#f5f5f5; border-color:#f5f5f5; }

.tabbar { position:fixed; bottom:calc(12px + env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%); width:356px; height:53px; box-sizing:border-box; padding:6px 8px; background:#f8f8f8; border:1px solid #fff; border-radius:31px; box-shadow:0 5px 13px 3px rgba(0,0,0,0.05); display:flex; align-items:center; z-index:100; }
.tab-item { position:relative; flex:1; height:39px; box-sizing:border-box; display:flex; align-items:center; justify-content:center; border-radius:19px; font-size:9px; font-weight:500; color:#8d8d8d; line-height:1; white-space:nowrap; }
.tab-item.active { flex:0 0 auto; padding:0 20px; background:#e9e9e9; font-size:11px; font-weight:800; color:#000; }
</style>
