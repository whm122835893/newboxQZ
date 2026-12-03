<template>
  <div class="rr-page">
    <div class="rr-navbar">
      <div class="rr-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
      <div class="rr-title">转售记录</div>
    </div>

    <div class="rr-tabs">
      <div class="rr-tab rr-tab-1" :class="{ active: activeTab === 0 }" @click="activeTab = 0">
        <span>我转售的</span>
      </div>
      <div class="rr-tab rr-tab-2" :class="{ active: activeTab === 1 }" @click="activeTab = 1">
        <span>我收到的</span>
      </div>
      <div class="rr-tab-line" :style="{ left: (activeTab === 0 ? 87.5 : 282.5) + 'px' }"></div>
    </div>

    <div class="rr-empty"><img src="/images/common/common-empty.png" /></div>
    <div class="rr-empty-text">暂无内容</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const activeTab = ref(0)
const goBack = () => router.back()
</script>

<style scoped>
.rr-page { position: relative; width: 100%; min-height: 100vh; background: #f4f6fa; }

.rr-navbar { position: relative; width: 100%; height: 0; }
.rr-back { position: absolute; left: 13px; top: 12px; width: 8px; height: 14px; }
.rr-back img { width: 8px; height: 14px; }
.rr-title { position: absolute; left: calc(50% - 1px); transform: translateX(-50%); top: 10.5px; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; }

.rr-tabs { position: relative; width: 100%; height: 0; }
.rr-tab { position: absolute; top: 44px; width: 76px; height: 25px; display: flex; align-items: center; justify-content: center; }
.rr-tab span { font-size: 14px; line-height: 23px; font-weight: 400; }
.rr-tab-1 { left: 59.5px; }
.rr-tab-2 { left: 254.5px; }
.rr-tab-1 span { color: #000; }
.rr-tab-2 span { color: #999; }
.rr-tab-line { position: absolute; top: 63px; width: 20px; height: 4px; background: #111; }

.rr-empty { position: absolute; left: 146.5px; top: 110px; width: 97px; height: 96px; }
.rr-empty img { width: 97px; height: 96px; }
.rr-empty-text { position: absolute; left: 169px; top: 206px; width: 52px; font-size: 13px; color: #999; line-height: 19px; }
</style>
