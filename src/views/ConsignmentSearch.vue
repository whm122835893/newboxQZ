<template>
  <div class="cs-page">
    <div class="cs-back" @click="goBack"><img src="/images/notice/back_btn.png" /></div>
    <div class="cs-search-box">
      <img class="cs-search-icon" src="/images/consign/search3.png" />
      <input class="cs-input" type="search" placeholder="请输入搜索内容" />
    </div>
    <div class="cs-search-text">搜索</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.cs-page { position: relative; width: 100%; min-height: 100vh; background: #fff; }

.cs-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; }
.cs-back img { width: 8px; height: 14px; }

.cs-search-box { position: absolute; left: 55.5px; top: 5px; width: 299px; height: 34px; background: #f2f2f2; border-radius: 100px; }
.cs-search-icon { position: absolute; left: 11px; top: 6px; width: 22px; height: 22px; }
.cs-input { position: absolute; left: 38px; top: 1px; width: 245px; height: 32px; border: none; outline: none; background: transparent; font-size: 14px; color: #111; }
.cs-input::placeholder { color: #909399; }

.cs-search-text { position: absolute; left: 354.5px; top: 12px; width: 28px; height: 20px; font-size: 14px; color: #303132; line-height: 20px; white-space: nowrap; }
</style>
