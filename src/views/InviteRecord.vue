<template>
  <div class="ir-page">
    <!-- 顶部导航 -->
    <div class="ir-navbar">
      <div class="ir-back" @click="goBack"></div>
      <div class="ir-nav-title">邀请列表</div>
    </div>

    <!-- Tab -->
    <div class="ir-tabs">
      <div class="ir-tab" :class="{ active: tab === 0 }" @click="tab = 0">
        <span>有效邀请</span>
        <div v-if="tab === 0" class="ir-tab-line"></div>
      </div>
      <div class="ir-tab" :class="{ active: tab === 1 }" @click="tab = 1">
        <span>无效邀请</span>
        <div v-if="tab === 1" class="ir-tab-line"></div>
      </div>
    </div>

    <!-- 空状态 -->
    <div class="ir-content">
      <div class="ir-empty"><img src="/images/common/common-empty.png" /></div>
      <div class="ir-empty-text">暂无内容</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const tab = ref(0)
</script>

<style scoped>
.ir-page { position: relative; width: 100%; min-height: 100vh; background: #f6f6f6; overflow: hidden; }
.ir-navbar { position: relative; height: 44px; background: #fff; }
.ir-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%; cursor: pointer;
}
.ir-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 17px; font-weight: 700; color: #000;
}
.ir-tabs { position: relative; height: 52px; background: #fff; display: flex; border-bottom: 2px solid #d6d6d6; }
.ir-tab { position: relative; flex: 1; display: flex; align-items: center; justify-content: center; }
.ir-tab span { font-size: 14px; color: #666; line-height: 20px; }
.ir-tab.active span { font-weight: 500; color: #333; }
.ir-tab-line { position: absolute; bottom: -2px; left: 50%; transform: translateX(-50%); width: 56px; height: 2px; background: #000; }

.ir-content { position: relative; }
.ir-empty { position: absolute; left: 146px; top: 109px; width: 97px; height: 96px; }
.ir-empty img { width: 97px; height: 96px; object-fit: contain; }
.ir-empty-text {
  position: absolute; left: 169px; top: 205px; width: 52px;
  text-align: center; font-size: 13px; color: #999;
}
</style>
