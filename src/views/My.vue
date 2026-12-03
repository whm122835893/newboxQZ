<template>
  <div class="my-page">
    <PullRefresh mode="lottie" @refresh="onRefresh">
    <!-- 顶部背景区（背景图已含星星和3D圆环） -->
    <div class="my-top">
      <div class="my-settings" @click="goSetting"></div>
      <div class="my-avatar"></div>
      <div class="my-userinfo">
        <div class="my-username">{{user.nickname}}<span class="my-verify"></span></div>
        <div class="my-chain">区块链ID | {{user.chain}}<span class="my-copy"></span></div>
        <div class="my-artist">数字艺术家</div>
      </div>
    </div>

    <!-- VIP（整张图为背景，已含文字） -->
    <div class="my-vip" @click="goVip"></div>

    <!-- 钱包 + 资产 -->
    <div class="my-cards">
      <div class="mini-card" @click="goWallet">
        <div class="mini-head"><span class="mini-icon wallet-icon"></span><span class="mini-title">我的钱包</span></div>
        <div class="mini-desc">点击查看<span class="mini-em">我的钱包</span></div>
        <span class="mini-arrow"></span>
      </div>
      <div class="mini-card" @click="goAssets">
        <div class="mini-head"><span class="mini-icon assets-icon"></span><span class="mini-title">我的资产</span></div>
        <div class="mini-desc">持有<span class="mini-num">{{user.assetNum}}</span>个</div>
        <div class="mini-desc2">点击查看我的数字资产</div>
        <span class="mini-arrow"></span>
      </div>
    </div>

    <!-- 我的订单 -->
    <div class="order-section">
      <div class="order-head">
        <span class="order-title">我的订单</span>
        <span class="order-all" @click="goOrders">查看全部›</span>
      </div>
      <div class="order-grid">
        <div class="order-item" v-for="o in orders" :key="o.name" @click="goOrders">
          <span class="order-icon" :class="o.icon"></span>
          <span class="order-label">{{o.name}}</span>
        </div>
      </div>
    </div>

    <!-- 底部导航 -->
    <nav class="tabbar">
      <div class="tab-item" @click="goTab('/pages/index/index')">首页</div>
      <div class="tab-item" @click="goTab('/pages/market/market')">市场</div>
      <div class="tab-item" @click="goTab('/pages/compound/task')">活动</div>
      <div class="tab-item" @click="goTab('/pages/notice/notice')">公告</div>
      <div class="tab-item active" @click="goTab('/pages/my/my')">NewBox</div>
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
// 设置图标（源站 doAction → /pages/my/setting）
const goSetting = () => router.push('/pages/my/setting')
const user = { nickname:'newboxXftWThdn', chain:'0x59c1e4b6...4de0db', assetNum:6 }
const orders = [
  { name:'待付款', icon:'oi-pending' },
  { name:'寄售中', icon:'oi-consigning' },
  { name:'已取消', icon:'oi-cancelled' },
  { name:'已完成', icon:'oi-completed' }
]
const goVip = () => router.push('/pages/my/vip')
const goWallet = () => router.push('/pages/wallet/wallet')
const goAssets = () => router.push('/pages/myCollection/myCollection')
const goOrders = () => router.push('/pages/order/list')
</script>

<style scoped>
.my-page { padding:0 21px 100px; min-height:100vh; background:#fff; }
.my-top { position:relative; height:341px; background:url('/images/my/mine-header-bg.png') no-repeat 50% 0%; background-size:100% 334px; margin:0 -21px; }
.my-settings { position:absolute; right:23px; top:91px; width:19px; height:17px; background:url('/images/my/mine-settings.png') no-repeat center/contain; }
.my-avatar { position:absolute; left:21px; top:166px; width:61px; height:61px; border-radius:50%; background:#fff url('/images/my/logo.png') no-repeat center/cover; box-shadow:0 2px 10px rgba(0,0,0,0.06); }
.my-userinfo { position:absolute; left:21px; top:238px; }
.my-username { font-size:22px; font-weight:800; color:#080707; display:flex; align-items:center; gap:4px; line-height:26px; }
.my-verify { display:inline-block; width:12px; height:12px; background:url('/images/my/mine-unverified.png') no-repeat center/contain; }
.my-chain { font-size:9px; color:#868786; margin-top:4px; display:flex; align-items:center; gap:4px; }
.my-copy { display:inline-block; width:10px; height:10px; background:url('/images/my/icon-copy.png') no-repeat center/contain; }
.my-artist { display:inline-block; font-size:9px; color:#ffc63c; border:1px solid #ffc63c; border-radius:10px; padding:3px 8px; margin-top:9px; }

.my-vip { margin-top:10px; height:62px; border-radius:10px; background:url('/images/my/mine-vip.png') no-repeat center/cover; }

.my-cards { display:flex; gap:10px; margin-top:12px; }
.mini-card { flex:1; height:100px; background:#fff; border-radius:12px; box-shadow:0 2px 14px rgba(0,0,0,0.05); padding:14px 12px; position:relative; }
.mini-head { display:flex; align-items:center; gap:6px; }
.mini-icon { width:16px; height:16px; border-radius:4px; display:inline-block; }
.wallet-icon { background:url('/images/my/mine-wallet.png') no-repeat center/contain; }
.assets-icon { background:url('/images/my/mine-assets.png') no-repeat center/contain; }
.mini-title { font-size:12px; font-weight:600; color:#000; }
.mini-desc { font-size:9px; color:#b3b3b4; margin-top:14px; }
.mini-em { color:#c8912f; }
.mini-num { color:#060607; font-size:13px; font-weight:600; margin:0 2px; }
.mini-desc2 { font-size:8px; color:#c8912f; margin-top:4px; }
.mini-arrow { position:absolute; right:12px; bottom:14px; width:8px; height:8px; background:url('/images/my/mine-right-nav.png') no-repeat center/contain; }

.order-section { margin-top:14px; background:#fff; border-radius:12px; box-shadow:0 2px 14px rgba(0,0,0,0.05); padding:16px 13px; }
.order-head { display:flex; align-items:center; justify-content:space-between; }
.order-title { font-size:15px; font-weight:600; color:#000; }
.order-all { font-size:10px; color:#adb0af; }
.order-grid { display:flex; justify-content:space-between; margin-top:18px; }
.order-item { display:flex; flex-direction:column; align-items:center; gap:8px; width:60px; }
.order-icon { width:28px; height:28px; display:inline-block; }
.oi-pending { background:url('/images/my/mine-pending-payment.png') no-repeat center/contain; }
.oi-consigning { background:url('/images/my/mine-consigning.png') no-repeat center/contain; }
.oi-cancelled { background:url('/images/my/mine-cancelled.png') no-repeat center/contain; }
.oi-completed { background:url('/images/my/mine-completed.png') no-repeat center/contain; }
.order-label { font-size:11px; color:#333; }

.tabbar { position:fixed; bottom:calc(12px + env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%); width:356px; height:53px; box-sizing:border-box; padding:6px 8px; background:#f8f8f8; border:1px solid #fff; border-radius:31px; box-shadow:0 5px 13px 3px rgba(0,0,0,0.05); display:flex; align-items:center; z-index:100; }
.tab-item { position:relative; flex:1; height:39px; box-sizing:border-box; display:flex; align-items:center; justify-content:center; border-radius:19px; font-size:9px; font-weight:500; color:#8d8d8d; line-height:1; white-space:nowrap; }
.tab-item.active { flex:0 0 auto; padding:0 20px; background:#e9e9e9; font-size:11px; font-weight:800; color:#000; }
</style>
