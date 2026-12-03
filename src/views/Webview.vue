<template>
  <div class="wv-page">
    <!-- 导航栏 -->
    <div class="wv-navbar">
      <img class="wv-back" src="/images/common/back_btn.png" alt="" @click="goBack" />
      <div class="wv-title">{{ name }}</div>
    </div>
    <!-- 协议内容 -->
    <iframe class="wv-frame" :src="url" frameborder="0"></iframe>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()
const router = useRouter()
const goBack = () => router.back()
const url = ref(decodeURIComponent(route.query.url || ''))
const name = ref(decodeURIComponent(route.query.name || ''))
</script>

<style scoped>
.wv-page {
  position: relative;
  width: 100%;
  height: 100vh;
  background: #fff;
  overflow: hidden;
}
.wv-navbar {
  position: relative;
  width: 100%;
  height: 44px;
  background: #fff;
}
.wv-back {
  position: absolute;
  left: 14px;
  top: 13px;
  width: 10px;
  height: 17px;
  cursor: pointer;
}
.wv-title {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 44px;
  line-height: 44px;
  text-align: center;
  font-size: 16px;
  font-weight: 700;
  color: #000;
}
.wv-frame {
  position: absolute;
  left: 0;
  top: 44px;
  width: 100%;
  height: calc(100% - 44px);
  border: none;
  background: #fff;
}
</style>
