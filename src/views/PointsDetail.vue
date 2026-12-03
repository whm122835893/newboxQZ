<template>
  <div class="pd-page">
    <!-- 返回箭头 -->
    <div class="pd-back" @click="goBack"></div>
    <!-- 标题 -->
    <div class="pd-title">积分明细</div>

    <!-- 三个 Tab -->
    <div class="pd-tabs">
      <div class="pd-tab" :class="{ active: tab === 0 }" @click="tab = 0">
        <span>全部</span>
        <div v-if="tab === 0" class="pd-tab-line"></div>
      </div>
      <div class="pd-tab" :class="{ active: tab === 1 }" @click="tab = 1">
        <span>积分获取</span>
        <div v-if="tab === 1" class="pd-tab-line"></div>
      </div>
      <div class="pd-tab" :class="{ active: tab === 2 }" @click="tab = 2">
        <span>积分消耗</span>
        <div v-if="tab === 2" class="pd-tab-line"></div>
      </div>
    </div>

    <!-- 空状态 -->
    <div class="pd-empty"><img src="/images/common/common-empty.png" /></div>
    <div class="pd-empty-text">暂无内容</div>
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
.pd-page { position: relative; width: 100%; min-height: 100vh; background: #f8f8f9; overflow: hidden; }

.pd-back {
  position: absolute; left: 13px; top: 59px; width: 8px; height: 14px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%; cursor: pointer;
}
.pd-title {
  position: absolute; left: 0; top: 54px; width: 100%; height: 25px;
  text-align: center; line-height: 25px; font-size: 17px; font-weight: 700; color: #000;
}

.pd-tabs { position: absolute; left: 31px; top: 107px; width: 328px; height: 30px; display: flex; }
.pd-tab { position: relative; flex: 1; text-align: center; }
.pd-tab span { font-size: 14px; color: #8c8c8c; line-height: 19px; }
.pd-tab.active span { font-weight: 600; color: #111; }
.pd-tab-line {
  position: absolute; top: 24px; left: 50%; transform: translateX(-50%);
  width: 18px; height: 4px; background: #fcc82b; border-radius: 2px;
}

.pd-empty { position: absolute; left: 147px; top: 313px; width: 97px; height: 96px; }
.pd-empty img { width: 97px; height: 96px; object-fit: contain; }
.pd-empty-text {
  position: absolute; left: 169px; top: 409px; width: 52px;
  text-align: center; font-size: 13px; color: #999;
}
</style>
