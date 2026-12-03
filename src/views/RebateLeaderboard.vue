<template>
  <div class="rl-page">
    <div class="rl-navbar">
      <div class="rl-back" @click="goBack"><img src="/images/notice/back_btn.png" /></div>
      <div class="rl-tabs">
        <div class="rl-tab" :class="{ active: activeTab === 0 }" @click="activeTab = 0"><span>日排行</span></div>
        <div class="rl-tab" :class="{ active: activeTab === 1 }" @click="activeTab = 1"><span>周排行</span></div>
        <div class="rl-tab" :class="{ active: activeTab === 2 }" @click="activeTab = 2"><span>月排行</span></div>
      </div>
    </div>

    <div class="rl-table-head">
      <div class="rl-th rl-th-rank">排名</div>
      <div class="rl-th rl-th-name">用户</div>
      <div class="rl-th rl-th-price">返佣金额</div>
    </div>

    <div class="rl-empty">
      <img src="/images/consign/common-empty.png" />
      <div class="rl-empty-text">暂无内容</div>
    </div>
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
.rl-page { position: relative; width: 100%; min-height: 100vh; background: #f4f6fa; }

.rl-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; }
.rl-back img { width: 8px; height: 14px; }

.rl-tabs { position: absolute; left: 16px; top: 60px; width: 402px; display: flex; }
.rl-tab { width: 134px; height: 21px; text-align: center; }
.rl-tab span { font-size: 15px; color: #414141; line-height: 21px; }

.rl-table-head { position: absolute; left: 16px; top: 81px; width: 358px; height: 41px; display: flex; align-items: center; }
.rl-th { font-size: 15px; color: #999; line-height: 21px; }
.rl-th-rank { width: 65.2px; }
.rl-th-name { width: 97.8px; }
.rl-th-price { width: 163px; text-align: right; }

.rl-empty { position: absolute; left: 16px; top: 226px; width: 358px; height: 131px; display: flex; flex-direction: column; align-items: center; }
.rl-empty img { width: 97px; height: 96px; }
.rl-empty-text { position: absolute; top: 96px; font-size: 13px; color: #999; line-height: 19px; }
</style>
