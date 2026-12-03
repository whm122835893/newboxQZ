<template>
  <div class="join-page">
    <!-- 头部：源站该页仅标题+返回，主体无内容 -->
    <div class="j-header">
      <div class="j-back" @click="goBack"></div>
      <div class="j-title">加入社群</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.join-page { min-height:100vh; background:#fff; padding-top:56px; }
.j-header { position:relative; height:0; }
.j-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.j-title {
  position:absolute; left:0; right:0; top:-41.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}
</style>
