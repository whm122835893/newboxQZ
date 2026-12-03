<template>
  <div class="lru-page">
    <!-- 顶部导航 -->
    <div class="lru-navbar">
      <div class="lru-back" @click="goBack"></div>
      <div class="lru-nav-title">活动规则</div>
    </div>

    <!-- 内容卡片（接口无数据，空） -->
    <div class="lru-content"></div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.lru-page { position: relative; width: 100%; min-height: 100vh; background: #fff; overflow: hidden; }
.lru-navbar { position: relative; height: 44px; }
.lru-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%;
  cursor: pointer;
}
.lru-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 17px; font-weight: 700; color: #000;
}
.lru-content {
  position: relative; margin: 15px 16px 0; width: 358px; height: 675px;
  background: #f4f6fa; border-radius: 12px;
}
</style>
