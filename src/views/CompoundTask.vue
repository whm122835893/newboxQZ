<template>
  <div class="ct-page">
    <!-- 顶部品牌 + 搜索 -->
    <div class="ct-header">
      <div class="ct-brand">
        <div class="ct-brand-name">NewBox</div>
        <div class="ct-brand-sub">NewBox精选活动</div>
      </div>
      <div class="ct-search">
        <div class="ct-search-input"><span>输入关键词搜索</span></div>
        <div class="ct-search-btn"><img src="/images/order/search.png" /></div>
      </div>
    </div>

    <!-- 轮播 banner -->
    <div class="ct-banner">
      <img src="/images/compound/task/banner.png" />
    </div>

    <!-- 4入口卡片 -->
    <div class="ct-entries">
      <div class="ct-entry" style="background-image:url('/images/compound/task/entry-checkin.png')"></div>
      <div class="ct-entry" style="background-image:url('/images/compound/task/entry-compose.png')"></div>
      <div class="ct-entry" style="background-image:url('/images/compound/task/entry-points.png')"></div>
      <div class="ct-entry" style="background-image:url('/images/compound/task/entry-lottery.png')"></div>
    </div>

    <!-- 精彩活动 -->
    <div class="ct-hot-title">精彩活动</div>
    <div class="ct-hot-list">
      <div v-for="(act, i) in activities" :key="i" class="ct-hot-item">
        <img class="ct-hot-cover" :src="act.cover" />
        <div class="ct-hot-right">
          <div class="ct-hot-time-bar"><span>{{ act.time }}</span></div>
          <div class="ct-hot-body">
            <div class="ct-hot-name">{{ act.title }}</div>
            <div class="ct-hot-action" :class="{ ended: act.ended }">{{ act.ended ? '活动结束' : '参与活动' }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部 tabBar -->
    <div class="ct-tabbar">
      <div class="ct-tab"><span>首页</span></div>
      <div class="ct-tab"><span>市场</span></div>
      <div class="ct-tab ct-tab-brand"><span>NewBox</span></div>
      <div class="ct-tab"><span>公告</span></div>
      <div class="ct-tab"><span>我的</span></div>
    </div>
  </div>
</template>

<script setup>
const activities = [
  { time:'2026/9/23 21:42 - 2026/12/31 21:42', title:'《NewBox补救》常驻通道', cover:'/images/compound/task/hot1.jpg', ended:false },
  { time:'2026/11/11 10:00 - 2026/11/11 17:00', title:'《风雪山神庙》合成通道', cover:'/images/compound/task/hot2.jpg', ended:true },
  { time:'2026/11/11 12:30 - 2026/11/11 13:00', title:'《NewBox初级藏宝令》合成通道', cover:'/images/compound/task/hot3.jpg', ended:true },
  { time:'2026/11/11 12:30 - 2026/11/11 13:00', title:'《NewBox中级藏宝令》合成通道', cover:'/images/compound/task/hot4.jpg', ended:true },
  { time:'2026/11/11 12:30 - 2026/11/11 13:00', title:'《NewBox高级藏宝令》合成通道', cover:'/images/compound/task/hot5.jpg', ended:true },
  { time:'2026/11/11 13:00 - 2026/11/11 13:30', title:'《启航》专属主题活动', cover:'/images/compound/task/hot6.jpg', ended:true }
]
</script>

<style scoped>
.ct-page { position:relative; min-height:100vh; background:#fafafa; padding-bottom:60px; }

.ct-header { position:relative; height:66px; }
.ct-brand { position:absolute; left:16px; top:33px; }
.ct-brand-name { font-size:15px; font-weight:800; color:#5a5a5a; line-height:17px; }
.ct-brand-sub { font-size:7px; color:#b9b9b9; line-height:10px; margin-top:0; }
.ct-search { position:absolute; left:178px; top:31px; height:31px; display:flex; gap:10px; }
.ct-search-input {
  width:152px; height:31px; background:#f1f1f1; border-radius:8px;
  display:flex; align-items:center; padding-left:10px; box-sizing:border-box;
}
.ct-search-input span { font-size:10px; color:#a3a3a3; }
.ct-search-btn {
  width:34px; height:31px; background:#070708; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
}
.ct-search-btn img { width:18px; height:17px; }

.ct-banner { position:relative; height:162px; margin:12px 16px 0; border-radius:18px; overflow:hidden; }
.ct-banner img { width:358px; height:162px; display:block; }

.ct-entries { position:relative; margin:8px 16px 0; display:grid; grid-template-columns:179px 179px; gap:0; }
.ct-entry { width:179px; height:87px; background-size:100% 100%; background-repeat:no-repeat; }

.ct-hot-title { position:relative; left:16px; top:31px; font-size:14px; font-weight:700; color:#111; line-height:17px; }
.ct-hot-list { position:relative; margin:15px 16px 0; }
.ct-hot-item { position:relative; height:95px; margin-bottom:19px; display:flex; gap:10px; }
.ct-hot-cover { width:95px; height:95px; border-radius:9px; object-fit:cover; }
.ct-hot-right { position:relative; width:253px; height:92px; }
.ct-hot-time-bar {
  height:27px; background:#f4f4f4; border-radius:9px 9px 0 0;
  display:flex; align-items:center; padding-left:10px; box-sizing:border-box;
}
.ct-hot-time-bar span { font-size:8px; color:#767676; }
.ct-hot-body {
  position:relative; height:65px; background:#fff; border-radius:0 0 9px 9px;
  display:flex; align-items:center; justify-content:space-between; padding:0 15px; box-sizing:border-box;
}
.ct-hot-name { font-size:11px; font-weight:600; color:#343434; width:147px; }
.ct-hot-action {
  width:64px; height:27px; border-radius:13px; background:#fff;
  border:1px solid #ddd; display:flex; align-items:center; justify-content:center;
  font-size:9px; font-weight:500; color:#000;
}
.ct-hot-action.ended { background:#e5e5e5; color:#a4a4a4; border:none; }

.ct-tabbar {
  position:fixed; left:0; bottom:0; width:390px; height:58px;
  background:#fff; display:flex; align-items:center; z-index:10;
  box-shadow:0 -1px 4px rgba(0,0,0,.05);
}
.ct-tab { flex:1; display:flex; align-items:center; justify-content:center; }
.ct-tab span { font-size:9px; font-weight:500; color:#8d8d8d; }
.ct-tab-brand span { font-size:11px; font-weight:800; color:#000; }
</style>
