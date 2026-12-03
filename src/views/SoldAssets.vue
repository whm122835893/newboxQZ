<template>
  <div class="sa-page">
    <PullRefresh mode="text" @refresh="onRefresh">
    <div class="sa-navbar">
      <div class="sa-back" @click="goBack"></div>
      <div class="sa-title">已售出资产</div>
    </div>
    <div class="sa-empty">
      <img src="/images/common/common-empty.png" class="sa-empty-img" />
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
.sa-page { position:relative; min-height:100vh; background:#fff; }
.sa-navbar { position:relative; height:44px; background:#fff; }
.sa-back {
  position:absolute; left:13px; top:15px;
  width:8px; height:14px;
  background:url('/images/myCollection/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.sa-title {
  position:absolute; left:91px; top:11px; width:208px;
  text-align:center; font-size:16px; font-weight:700; color:#111;
  line-height:22px;
}
/* 空状态：图片内含"暂时没有更多数据哦"文字 */
.sa-empty { position:absolute; left:0; top:0; width:390px; height:100vh; }
.sa-empty-img {
  position:absolute; left:147px; top:125px;
  width:97px; height:96px;
}
</style>
