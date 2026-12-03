<template>
  <div class="cp-page">
    <PullRefresh mode="lottie" @refresh="onRefresh">
    <!-- 顶部导航 -->
    <div class="cp-navbar">
      <div class="cp-back" @click="goBack"></div>
      <div class="cp-title">合成活动</div>
    </div>

    <!-- 搜索框 -->
    <div class="cp-search">
      <div class="cp-search-input">
        <span>输入活动关键词搜索</span>
      </div>
      <div class="cp-search-btn">
        <img src="/images/order/search.png" />
      </div>
    </div>

    <!-- 空状态 -->
    <div class="cp-empty">
      <img src="/images/common/common-empty.png" />
    </div>
    </PullRefresh>
  </div>
</template>

<script setup>
import PullRefresh from '../components/PullRefresh.vue'
// 复刻源站 mescroll 下拉刷新：数据完成后停留 2000ms 收起
const onRefresh = (done) => { done() }
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.cp-page { position:relative; min-height:100vh; background:#f7f7f7; }

.cp-navbar { position:relative; height:44px; background:transparent; }
.cp-back {
  position:absolute; left:13px; top:5px; width:34px; height:34px;
  border-radius:50%; background:rgba(244,244,244,.5);
  display:flex; align-items:center; justify-content:center; cursor:pointer;
}
.cp-back::after {
  content:''; width:8px; height:13px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
}
.cp-title {
  position:absolute; left:91px; top:11px; width:208px;
  text-align:center; font-size:16px; color:#111; line-height:22px;
}

.cp-search { position:relative; height:31px; margin:8px 17px 0; }
.cp-search-input {
  position:absolute; left:0; top:0; width:305px; height:31px;
  background:#fff; border-radius:8px;
  display:flex; align-items:center; padding-left:12px; box-sizing:border-box;
}
.cp-search-input span { font-size:12px; color:#b0b0b0; }
.cp-search-btn {
  position:absolute; left:322px; top:0; width:34px; height:31px;
  background:#070708; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
}
.cp-search-btn img { width:18px; height:17px; }

.cp-empty { position:relative; height:300px; }
.cp-empty img {
  position:absolute; left:147px; top:77px; width:97px; height:96px;
}
</style>
