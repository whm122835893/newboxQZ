<template>
  <div class="or-page">
    <!-- 顶部导航 -->
    <div class="or-navbar">
      <div class="or-back" @click="goBack"></div>
      <div class="or-title">开盒记录</div>
    </div>

    <!-- 空状态 -->
    <div class="or-empty">
      <img src="/images/common/common-empty.png" />
      <div class="or-empty-text">暂无内容</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.or-page { position:relative; min-height:100vh; background:#f4f6fa; }

.or-navbar { position:relative; height:44px; background:transparent; }
.or-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.or-title {
  position:absolute; left:0; top:-4px; width:390px;
  text-align:center; font-size:18px; font-weight:700; color:#000; line-height:52px;
}

.or-empty { position:relative; height:300px; }
.or-empty img {
  position:absolute; left:147px; top:60px; width:97px; height:96px;
}
.or-empty-text {
  position:absolute; left:169px; top:156px; width:52px;
  text-align:center; font-size:13px; color:#999; line-height:19px;
}
</style>
