<template>
  <div class="ol-page">
    <!-- 顶部导航：返回 + 一级Tab -->
    <div class="ol-navbar">
      <div class="ol-back" @click="goBack"></div>
      <div class="ol-nav-tabs">
        <div v-for="(t, i) in navTabs" :key="t"
             class="ol-nav-tab" :class="{ active: navIndex === i }"
             @click="navIndex = i">{{ t }}</div>
        <div class="ol-nav-line" :style="{ left: (18.5 + navIndex * 65) + 'px' }"></div>
      </div>
    </div>

    <!-- 搜索框 -->
    <div class="ol-header">
      <div class="ol-search-input">
        <span>输入订单关键词搜索</span>
      </div>
      <div class="ol-search-btn">
        <img src="/images/order/search.png" />
      </div>
    </div>

    <!-- 二级状态胶囊Tab -->
    <div class="ol-status-wrap">
      <div v-for="(s, i) in statusTabs" :key="s"
           class="ol-status" :class="{ active: statusIndex === i }"
           @click="statusIndex = i">{{ s }}</div>
    </div>

    <!-- 订单列表 -->
    <div class="ol-list">
      <div class="ol-card" @click="goDetail">
        <div class="ol-card-head">
          <div class="ol-sn-row">
            <span class="ol-sn">2026091912323551499951686180</span>
            <img class="ol-copy" src="/images/myCollection/icon-copy.png" />
          </div>
          <span class="ol-status-text">转入成功</span>
        </div>
        <div class="ol-card-body">
          <img class="ol-cover" src="/images/order/goods-cover.jpg" />
          <div class="ol-info">
            <div class="ol-goods-name">I’m sorry合成资格抽奖卡</div>
            <div class="ol-meta">2026-09-19 12:32:35</div>
          </div>
          <div class="ol-side">
            <div class="ol-price-block">
              <span class="ol-price-label">实付款</span>
              <span class="ol-price">¥ 0.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const goDetail = () => router.push('/pages/order/defaultDetail?id=1144912&orderType=3')

const navTabs = ['常规', '求购', '委托', '寄售']
const navIndex = ref(0)
const statusTabs = ['ALL', '已完成', '批量付', '待支付', '进行中', '已取消']
const statusIndex = ref(0)
</script>

<style scoped>
.ol-page { position:relative; min-height:100vh; background:#fafafa; }

/* 顶部导航 */
.ol-navbar { position:relative; height:44px; background:transparent; }
.ol-back {
  position:absolute; left:13px; top:8px; width:29px; height:29px;
  border-radius:50%; background:#f4f4f4;
  background-image:url('/images/login/back_btn.png'); background-repeat:no-repeat;
  background-position:center; background-size:7px 13px;
  cursor:pointer;
}
.ol-nav-tabs { position:absolute; left:65px; top:4px; width:260px; height:37px; display:flex; }
.ol-nav-tab {
  width:65px; height:37px; display:flex; align-items:center; justify-content:center;
  font-size:14px; font-weight:500; color:#9b9b9b; cursor:pointer;
}
.ol-nav-tab.active { font-size:15px; font-weight:700; color:#070708; }
.ol-nav-line {
  position:absolute; top:31px; width:28px; height:4px;
  background:#070708; border-radius:2px; transition:left .2s;
}

/* 搜索框 */
.ol-header { position:relative; height:31px; margin:6px 0 0; display:flex; align-items:center; }
.ol-search-input {
  position:absolute; left:18px; top:0; width:314px; height:31px;
  background:#fff; border-radius:8px;
  display:flex; align-items:center; padding-left:12px; box-sizing:border-box;
}
.ol-search-input span { font-size:11px; color:#9b9b9b; }
.ol-search-btn {
  position:absolute; left:335px; top:0; width:34px; height:31px;
  background:#070708; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
}
.ol-search-btn img { width:18px; height:17px; }

/* 状态胶囊 */
.ol-status-wrap { position:relative; height:27px; margin:12px 18px 0; display:flex; gap:8px; }
.ol-status {
  height:27px; padding:0 12px; border-radius:13px;
  background:#f2f2f2; color:#9b9b9b; font-size:9px; font-weight:500;
  display:flex; align-items:center; justify-content:center; cursor:pointer;
}
.ol-status.active { background:#070708; color:#fff; font-weight:700; }

/* 订单卡片 */
.ol-list { position:relative; margin-top:20px; }
.ol-card {
  position:relative; left:18px; width:354px; height:122px;
  background:#fff; border-radius:10px; overflow:hidden; cursor:pointer;
}
.ol-card-head {
  position:relative; height:33px; background:#f2f2f2;
  display:flex; align-items:center; justify-content:space-between; padding:0 12px; box-sizing:border-box;
}
.ol-sn-row { display:flex; align-items:center; gap:6px; }
.ol-sn { font-size:10px; color:#535353; width:153px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ol-copy { width:9px; height:9px; }
.ol-status-text { font-size:10px; font-weight:700; color:#111; }
.ol-card-body { position:relative; height:89px; }
.ol-cover {
  position:absolute; left:12px; top:12px; width:65px; height:65px;
  border-radius:9px; object-fit:cover;
}
.ol-info { position:absolute; left:87px; top:12px; width:205px; height:65px; }
.ol-goods-name {
  position:absolute; left:0; top:0; font-size:14px; font-weight:600; color:#161616;
  max-width:205px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
}
.ol-meta { position:absolute; left:0; top:24px; font-size:10px; color:#ACACAC; }
.ol-side { position:absolute; right:12px; top:12px; width:70px; height:65px; }
.ol-price-block {
  position:absolute; right:0; top:37px;
  display:flex; flex-direction:column; align-items:flex-end;
}
.ol-price-label { font-size:8px; color:#595959; white-space:nowrap; }
.ol-price { font-size:13px; font-weight:600; color:#000; white-space:nowrap; }
</style>
