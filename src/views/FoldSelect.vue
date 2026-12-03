<template>
  <div class="fs-page">
    <div class="fs-navbar">
      <div class="fs-back" @click="goBack"></div>
      <div class="fs-title">移入藏品</div>
      <div class="fs-action">移入</div>
    </div>
    <div class="fs-empty">
      <img src="/images/common/common-empty.png" class="fs-empty-img" />
      <div class="fs-empty-text">暂无内容</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.fs-page { position:relative; min-height:100vh; background:#f7f7f7; }
.fs-navbar { position:relative; height:44px; background:#f7f7f7; }
.fs-back {
  position:absolute; left:13px; top:15px;
  width:8px; height:14px;
  background:url('/images/myCollection/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.fs-title {
  position:absolute; left:91px; top:10px; width:208px;
  text-align:center; font-size:17px; font-weight:700; color:#000;
  line-height:25px;
}
.fs-action {
  position:absolute; right:13px; top:12px;
  font-size:14px; color:#2a51ef; line-height:20px;
}
.fs-empty { position:absolute; left:0; top:0; width:390px; height:100vh; }
.fs-empty-img {
  position:absolute; left:147px; top:127px;
  width:97px; height:96px;
}
.fs-empty-text {
  position:absolute; left:169px; top:223px;
  font-size:13px; color:#999; line-height:19px;
}
</style>
