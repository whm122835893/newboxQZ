<template>
  <div class="cr-page">
    <!-- 顶部导航 -->
    <div class="cr-navbar">
      <div class="cr-back" @click="goBack"></div>
      <div class="cr-title">活动记录</div>
    </div>

    <!-- 空状态 -->
    <div class="cr-empty">
      <img src="/images/common/common-empty.png" />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.cr-page { position:relative; min-height:100vh; background:#f7f7f7; }

.cr-navbar { position:relative; height:113px; background:transparent; }
.cr-back {
  position:absolute; left:38px; top:54px; width:25px; height:25px;
  background:transparent; cursor:pointer;
}
.cr-title {
  position:absolute; left:127px; top:44px; width:136px;
  text-align:center; font-size:17px; font-weight:700; color:#111; line-height:45px;
}

.cr-empty { position:relative; height:300px; }
.cr-empty img {
  position:absolute; left:147px; top:154px; width:97px; height:96px;
}
</style>
