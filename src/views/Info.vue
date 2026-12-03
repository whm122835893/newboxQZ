<template>
  <div class="info-page">
    <!-- 头部 -->
    <div class="info-header">
      <div class="info-back" @click="goBack"></div>
      <div class="info-title">个人信息</div>
    </div>

    <!-- 列表 -->
    <div class="info-list">
      <div class="info-row info-row-avatar">
        <span class="info-label">头像</span>
        <img class="info-logo" src="/images/setting/logo.png" alt="" />
      </div>
      <div class="info-row info-row-nick" @click="editNick">
        <span class="info-label">昵称</span>
        <span class="info-arrow"></span>
      </div>
      <div class="info-row info-row-phone" @click="editPhone">
        <span class="info-label">手机号</span>
        <span class="info-arrow"></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const editNick = () => { /* mock */ }
const editPhone = () => { /* mock */ }
</script>

<style scoped>
.info-page { min-height:100vh; background:#f5f5f5; padding-top:68px; }
.info-header { position:relative; height:0; }
.info-back {
  position:absolute; left:13px; top:-53px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
}
.info-title {
  position:absolute; left:0; right:0; top:-55px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}

.info-list { background:#fff; }
.info-row {
  position:relative; height:53px;
  display:flex; align-items:center;
  padding:0 16px;
}
.info-row-avatar { height:65px; }
.info-row:not(:last-child)::after {
  content:''; position:absolute; left:16px; right:16px; bottom:0;
  height:1px; background:#f0f0f0;
}
.info-label { font-size:14px; color:#000; line-height:15px; }
.info-logo { position:absolute; right:16px; top:50%; transform:translateY(-50%); width:62px; height:62px; object-fit:contain; }
.info-arrow {
  position:absolute; right:16px; top:50%; transform:translateY(-50%);
  width:6px; height:11px;
  background:url('/images/setting/arrow-right-black.png') no-repeat center/contain;
}
</style>
