<template>
  <div class="mc-page">
    <PullRefresh mode="text" text-color="#FFBB56" text-in-offset="" text-out-offset="" text-loading="" @refresh="onRefresh">
    <!-- 导航栏 -->
    <div class="mc-navbar">
      <div class="mc-back" @click="goBack"></div>
      <div class="mc-nav-center">
        <div class="mc-nav-title">我的资产</div>
        <div class="mc-nav-sub">ASSETS</div>
      </div>
      <div class="mc-search" @click="goSearch"></div>
    </div>

    <!-- 头部 -->
    <div class="mc-header">
      <div class="mc-page-title">我的资产</div>
      <div class="mc-tabs">
        <div
          class="mc-tab"
          v-for="(t, i) in tabs"
          :key="t"
          :class="{ 'mc-tab-active': activeTab === i }"
          @click="activeTab = i"
        >{{ t }}</div>
      </div>
    </div>

    <!-- 列表：数字艺术品 -->
    <div class="mc-list" v-if="activeTab === 0">
      <div
        class="mc-card"
        v-for="(item, idx) in collections"
        :key="item.code"
        :style="cardStyle(idx)"
        @click="openDetail(item)"
      >
        <img class="mc-cover" :src="item.cover" />
        <div class="mc-body">
          <div class="mc-row1">
            <span class="mc-name">{{ item.name }}</span>
            <span class="mc-badge">发行 {{ item.issue }}份</span>
          </div>
          <div class="mc-row2">
            <span class="mc-cat">数字艺术</span>
          </div>
        </div>
        <span class="mc-chevron">›</span>
      </div>
    </div>

    <!-- 列表：盲盒（当前账号无数据） -->
    <div class="mc-list" v-else>
      <div class="mc-empty">暂无盲盒资产</div>
    </div>

    <!-- 藏品操作弹窗 -->
    <div class="pop-mask" v-if="showPop" @click="showPop = false"></div>
    <div class="pop-card" v-if="showPop">
      <img class="pop-close" src="/images/myCollection/popup-close.png" @click="showPop = false" />
      <div class="pop-header">
        <div class="pop-header-main">
          <div class="pop-title-row">
            <span class="pop-title">{{ current.name }}</span>
            <span class="pop-badge">发行 {{ current.issue }}</span>
          </div>
          <div class="pop-hold">持有:1个</div>
        </div>
        <div class="pop-actions">
          <div class="pop-btn-cancel" @click="showPop = false">批量取消</div>
          <div class="pop-btn-batch">批量寄售</div>
        </div>
      </div>
      <div class="pop-scroll">
        <div class="pop-item">
          <img class="pop-item-cover" :src="current.cover" />
          <div class="pop-item-body">
            <div class="pop-item-code">{{ current.code }}</div>
            <div class="pop-item-price">购入价格: <span class="pop-item-price-num">--</span></div>
          </div>
          <div class="pop-gosell">去寄售</div>
        </div>
      </div>
    </div>
    </PullRefresh>
  </div>
</template>

<script setup>
import PullRefresh from '../components/PullRefresh.vue'
// 复刻源站 mescroll 下拉刷新：数据完成后停留 2000ms 收起
const onRefresh = (done) => { done() }
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const goSearch = () => router.push('/pages/myCollection/search')

const tabs = ['数字艺术品', '盲盒']
const activeTab = ref(0)

const collections = [
  { name: '最强王者-回家资格卡', issue: '300000', code: '#136522', cover: '/images/myCollection/cover1.jpg' },
  { name: '签到卡', issue: '100000', code: '#102938', cover: '/images/myCollection/cover2.png' },
  { name: '我家有喜', issue: '120000', code: '#204811', cover: '/images/myCollection/cover3.jpg' }
]

// 三张卡片统一左对齐：x=27 w=344；cover 相对卡片 left+12 top+10 → 封面左边缘统一 x=39
// 卡片高75px，卡片间距 GAP=12px（源站为0/紧挨，按需求加大留白）
const CARD_GAP = 12
const cardStyle = (idx) => ({ left: '27px', width: '344px', top: (170 + idx * (75 + CARD_GAP)) + 'px' })

const showPop = ref(false)
const current = ref(collections[0])
const openDetail = (item) => { current.value = item; showPop.value = true }
</script>

<style scoped>
.mc-page { position:relative; min-height:100vh; background:#f8f8f9; overflow:hidden; }

/* 导航栏 */
.mc-navbar { position:relative; height:44px; }
.mc-back {
  position:absolute; left:13px; top:8px;
  width:29px; height:29px; border-radius:50%;
  background:#f4f4f4 url('/images/myCollection/back_btn.png') no-repeat center/7px 13px;
}
.mc-nav-center {
  position:absolute; left:165px; top:7px; width:60px;
  display:flex; flex-direction:column; align-items:center;
}
.mc-nav-title { font-size:15px; font-weight:600; line-height:18px; color:#000; }
.mc-nav-sub { font-size:8px; font-weight:500; line-height:10px; color:#8b8b8b; }
.mc-search {
  position:absolute; right:13px; top:14px;
  width:16px; height:16px;
  background:url('/images/myCollection/search_icon.png') no-repeat center/contain;
}

/* 头部 */
.mc-header { position:relative; height:126px; }
.mc-page-title {
  position:absolute; left:19px; top:26px;
  font-size:28px; font-weight:800; line-height:34px; color:#070708;
}
.mc-tabs {
  position:absolute; left:19px; top:74px;
  width:352px; height:32px;
  background:#fff; border-radius:8px;
  display:flex; align-items:center; padding:4px 9px; box-sizing:border-box; gap:4px;
}
.mc-tab {
  width:95px; height:23px;
  display:flex; align-items:center; justify-content:center;
  font-size:11px; color:#fff; border-radius:6px;
  background:#d9d9d9;
}
.mc-tab-active { background:#111; color:#fff; }

/* 列表 */
.mc-list { position:static; }
.mc-card {
  position:absolute; height:75px;
  background:#fff; border-radius:11px;
  display:flex; align-items:center; box-sizing:border-box;
}
.mc-cover {
  position:absolute; left:12px; top:10px;
  width:54px; height:54px; border-radius:8px; object-fit:fill;
}
.mc-body {
  position:absolute; left:76px; top:19px;
  display:flex; flex-direction:column; gap:6px;
}
.mc-row1 { display:flex; align-items:center; gap:6px; height:17px; }
.mc-name { font-size:14px; font-weight:600; line-height:17px; color:#070708; max-width:120px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mc-badge {
  font-size:7px; line-height:8px; color:#8b8b8b; background:#f5f5f5;
  padding:3px 5px; border-radius:3px; white-space:nowrap;
}
.mc-row2 { display:flex; align-items:center; height:13px; }
.mc-cat { font-size:7px; line-height:7px; color:#fff; background:#111; padding:3px 5px; border-radius:3px; }
.mc-chevron {
  position:absolute; right:13px; top:26px;
  font-size:15px; color:#b0b0b0;
}
.mc-empty { text-align:center; color:#b0b0b0; font-size:13px; padding-top:40px; }

/* 弹窗 */
.pop-mask { position:fixed; inset:0; background:rgba(0,0,0,0.55); z-index:50; }
.pop-card {
  position:fixed; left:10px; right:10px; bottom:0; height:169px;
  background:#fff; border-radius:20px 20px 0 0; z-index:51; box-sizing:border-box;
}
.pop-close {
  position:absolute; right:20px; top:20px; width:19px; height:19px;
}
.pop-header { position:absolute; left:20px; top:20px; height:43px; display:flex; justify-content:flex-start; gap:10px; }
.pop-header-main { display:flex; flex-direction:column; gap:10px; }
.pop-title-row { display:flex; align-items:center; gap:8px; }
.pop-title { font-size:16px; font-weight:700; color:#070708; max-width:52px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.pop-badge { font-size:10px; color:#8b8b8b; background:#f0f0f0; padding:3px 7px; border-radius:9px; white-space:nowrap; }
.pop-hold { font-size:12px; color:#4a4a4a; }
.pop-actions { display:flex; gap:8px; flex-shrink:0; }
.pop-btn-cancel, .pop-btn-batch {
  height:29px; padding:0 14px; border-radius:14px;
  display:flex; align-items:center; justify-content:center;
  font-size:12px; white-space:nowrap; flex-shrink:0;
}
.pop-btn-cancel { background:#fff; border:1px solid #ddd; color:#000; box-sizing:border-box; }
.pop-btn-batch { background:#000; color:#fff; }
.pop-scroll { position:absolute; left:20px; right:20px; top:79px; height:58px; }
.pop-item { display:flex; align-items:center; gap:10px; }
.pop-item-cover { width:49px; height:49px; border-radius:8px; object-fit:cover; }
.pop-item-body { flex:1; display:flex; flex-direction:column; gap:6px; }
.pop-item-code { font-size:14px; font-weight:700; color:#070708; }
.pop-item-price { font-size:11px; color:#8b8b8b; }
.pop-item-price-num { color:#4a4a4a; }
.pop-gosell {
  width:64px; height:29px; border-radius:14px; background:#000; color:#fff;
  display:flex; align-items:center; justify-content:center; font-size:12px;
}
</style>
