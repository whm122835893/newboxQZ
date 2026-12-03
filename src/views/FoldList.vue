<template>
  <div class="fl-page">
    <div class="fl-navbar">
      <div class="fl-back" @click="goBack"></div>
      <div class="fl-title">折叠藏品列表</div>
      <div class="fl-manage">管理</div>
    </div>
    <div class="fl-empty">
      <img src="/images/common/common-empty.png" class="fl-empty-img" />
      <div class="fl-empty-text">暂无内容</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.fl-page { position:relative; min-height:100vh; background:#fff; }
.fl-navbar { position:relative; height:44px; background:#fff; }
.fl-back {
  position:absolute; left:13px; top:15px;
  width:8px; height:14px;
  background:url('/images/myCollection/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.fl-title {
  position:absolute; left:91px; top:10px; width:208px;
  text-align:center; font-size:17px; font-weight:700; color:#000;
  line-height:25px;
}
.fl-manage {
  position:absolute; right:13px; top:12px;
  font-size:14px; color:#333; line-height:20px;
}
.fl-empty { position:absolute; left:0; top:0; width:390px; height:100vh; }
.fl-empty-img {
  position:absolute; left:147px; top:127px;
  width:97px; height:96px;
}
.fl-empty-text {
  position:absolute; left:169px; top:223px;
  font-size:13px; color:#999; line-height:19px;
}
</style>
