<template>
  <div class="flow-page">
    <!-- 头部 -->
    <div class="f-header">
      <div class="f-back" @click="goBack"></div>
      <div class="f-title">流转记录</div>
    </div>

    <!-- 空状态 -->
    <div class="f-empty">
      <img class="f-empty-img" src="/images/common/common-empty.png" alt="" />
      <div class="f-empty-line1">暂时没有更多数据哦</div>
      <div class="f-empty-line2">暂无内容</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.flow-page { min-height:100vh; background:#fff; padding-top:56px; position:relative; }
.f-header { position:relative; height:0; }
.f-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.f-title {
  position:absolute; left:0; right:0; top:-41.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}

.f-empty-img {
  position:absolute; left:146.5px; top:148px;
  width:97px; height:96px; object-fit:contain;
}
.f-empty-line1 {
  position:absolute; left:0; right:0; top:230px;
  text-align:center; font-size:13px; color:#d8d8d8;
}
.f-empty-line2 {
  position:absolute; left:0; right:0; top:247px;
  text-align:center; font-size:13px; color:#999;
}
</style>
