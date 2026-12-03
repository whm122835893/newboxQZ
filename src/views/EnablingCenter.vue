<template>
  <div class="enabling-page">
    <!-- 头部：源站该页主体为空，仅标题+返回 -->
    <div class="e-header">
      <div class="e-back" @click="goBack"></div>
      <div class="e-title">赋能中心</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.enabling-page { min-height:100vh; background:#fff; padding-top:56px; }
.e-header { position:relative; height:0; }
.e-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.e-title {
  position:absolute; left:0; right:0; top:-41.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}
</style>
