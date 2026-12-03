<template>
  <div class="nl-page">
    <!-- 顶部导航 -->
    <div class="nl-navbar">
      <div class="nl-back" @click="goBack"><img src="/images/notice/back_btn.png" /></div>
      <div class="nl-title">公告列表</div>
    </div>
    <!-- 源站此页为搜索结果页，需 search 参数并交互才加载；直达/带参均无自动数据，
         list 容器为空、空状态与加载中节点均 display:none，主体忠实还原为空白 -->
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.nl-page { position: relative; width: 100%; min-height: 100vh; background: #fff; }

.nl-navbar { position: relative; width: 100%; height: 44px; background: #fff; }
.nl-back { position: absolute; left: 13px; top: 15px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: flex-start; z-index: 2; }
.nl-back img { width: 8px; height: 14px; }
.nl-title { position: absolute; left: 50%; transform: translateX(-50%); top: 9.5px; width: 208px; text-align: center; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; }
</style>
