<template>
  <div class="id-page">
    <div class="id-navbar">
      <div class="id-back" @click="goBack"><img src="/images/notice/back_btn.png" /></div>
      <div class="id-title">被邀请人清单</div>
    </div>

    <div class="id-table-head">
      <div class="id-th id-th-nick">昵称</div>
      <div class="id-th id-th-join">加入时间</div>
      <div class="id-th id-th-first">首次交易日期</div>
      <div class="id-th id-th-all">总交易金额</div>
      <div class="id-th id-th-month">本自然月交易金额</div>
    </div>

    <div class="id-empty">
      <img src="/images/consign/common-empty.png" />
      <div class="id-empty-text">暂无内容</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.id-page { position: relative; width: 100%; min-height: 100vh; background: #f4f6fa; }

.id-navbar { position: absolute; left: 0; top: 0; width: 100%; height: 44px; }
.id-back { position: absolute; left: 13px; top: 12px; width: 8px; height: 14px; }
.id-back img { width: 8px; height: 14px; }
.id-title { position: absolute; left: 50%; transform: translateX(-50%); top: 10.5px; width: 208px; text-align: center; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; }

.id-table-head { position: absolute; left: 5px; top: 60px; width: 380px; height: 48px; display: flex; }
.id-th { height: 48px; border: 1px solid #333; box-sizing: border-box; font-size: 8px; color: #555; display: flex; align-items: center; justify-content: center; text-align: center; }
.id-th-nick { width: 34.6px; }
.id-th-join { width: 69.1px; }
.id-th-first { width: 86.3px; }
.id-th-all { width: 86.3px; }
.id-th-month { width: 103.6px; }

.id-empty { position: absolute; left: 0; top: 212px; width: 390px; display: flex; flex-direction: column; align-items: center; }
.id-empty img { width: 97px; height: 96px; }
.id-empty-text { margin-top: 0px; font-size: 13px; color: #999; line-height: 19px; }
</style>
