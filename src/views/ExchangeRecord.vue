<template>
  <div class="er-page">
    <!-- 返回箭头 -->
    <div class="er-back" @click="goBack"></div>
    <!-- 标题 -->
    <div class="er-title">兑换记录</div>

    <!-- 空状态 -->
    <div class="er-empty"><img src="/images/common/common-empty.png" /></div>
    <div class="er-empty-text">暂无内容</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.er-page { position: relative; width: 100%; min-height: 100vh; background: #f4f6fa; overflow: hidden; }

.er-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%; cursor: pointer;
}
.er-title {
  position: absolute; left: 0; top: 10px; width: 100%; height: 25px;
  text-align: center; line-height: 25px; font-size: 17px; font-weight: 700; color: #000;
}

.er-empty { position: absolute; left: 147px; top: 268px; width: 97px; height: 96px; }
.er-empty img { width: 97px; height: 96px; object-fit: contain; }
.er-empty-text {
  position: absolute; left: 169px; top: 364px; width: 52px;
  text-align: center; font-size: 13px; color: #999;
}
</style>
