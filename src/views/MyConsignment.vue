<template>
  <div class="mc-page">
    <div class="mc-navbar">
      <div class="mc-back" @click="goBack"><img src="/images/notice/back_btn.png" /></div>
      <div class="mc-title">我的寄售</div>
    </div>

    <div class="mc-header">
      <div class="mc-search">
        <div class="mc-search-input">
          <input class="mc-search-field" type="search" placeholder="输入藏品名称搜索" />
        </div>
        <div class="mc-search-btn"><img src="/images/consign/common-search.png" /></div>
      </div>
      <div class="mc-tabs">
        <div class="mc-tab" :class="{ active: activeTab === 0 }" @click="activeTab = 0">全部</div>
        <div class="mc-tab" :class="{ active: activeTab === 1 }" @click="activeTab = 1">寄售中</div>
        <div class="mc-tab" :class="{ active: activeTab === 2 }" @click="activeTab = 2">已成交</div>
      </div>
    </div>

    <div class="mc-empty">
      <img src="/images/consign/common-empty.png" />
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
.mc-page { position: relative; width: 100%; min-height: 100vh; background: #fafafa; }

.mc-navbar { position: static; width: 100%; height: 0; background: transparent; }
.mc-back { position: absolute; left: 18px; top: 36.5px; width: 12px; height: 12px; }
.mc-back img { width: 12px; height: 12px; }
.mc-title { position: absolute; left: 50%; transform: translateX(-50%); top: 31.5px; width: 208px; text-align: center; font-size: 16px; font-weight: 700; color: #111; line-height: 22px; white-space: nowrap; }

.mc-header { position: static; width: 100%; height: 0; background: transparent; }
.mc-search { position: absolute; left: 0; top: 75px; width: 390px; height: 31px; display: flex; gap: 3px; }
.mc-search-input { position: absolute; left: 18px; top: 0; width: 314px; height: 31px; background: #fff; border-radius: 8px; }
.mc-search-field { position: absolute; left: 10px; top: 0; width: 294px; height: 31px; border: none; outline: none; background: transparent; font-size: 12px; color: #111; }
.mc-search-field::placeholder { color: #b0b0b0; }
.mc-search-btn { position: absolute; left: 335px; top: 0; width: 34px; height: 31px; background: #070708; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
.mc-search-btn img { position: absolute; width: 18px; height: 17px; }

.mc-tabs { position: absolute; left: 18px; top: 118px; display: flex; gap: 8px; }
.mc-tab { width: 44px; height: 27px; background: #f2f2f2; border-radius: 13px; font-size: 9px; color: #9b9b9b; font-weight: 500; text-align: center; line-height: 27px; }
.mc-tab:nth-child(2), .mc-tab:nth-child(3) { width: 53px; }
.mc-tab.active { background: #070708; color: #fff; font-weight: 700; }

.mc-empty { position: absolute; left: 0; top: 161px; width: 390px; height: 312px; display: flex; align-items: center; justify-content: center; }
.mc-empty img { width: 97px; height: 96px; }
</style>
