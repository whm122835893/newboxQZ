<template>
  <div class="si-page">
    <!-- 顶部导航 -->
    <div class="si-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
    <div class="si-title">风雪山神庙</div>

    <!-- 藏品行情头部 -->
    <div class="si-thumb"><img src="/images/market/ms-fengxue.jpg" /></div>
    <div class="si-name">风雪山神庙</div>

    <div class="si-q-label">今日最高</div>
    <div class="si-q-val si-red si-q1">￥1000.00</div>
    <div class="si-q-label si-q-l2">今日成交量</div>
    <div class="si-q-val si-gray si-q2">0</div>
    <div class="si-q-label si-q-l3">今日最低</div>
    <div class="si-q-val si-red si-q3">￥1000.00</div>
    <div class="si-q-label si-q-l4">今日地板价</div>
    <div class="si-q-val si-green si-q4">￥799</div>

    <!-- 成交记录标题 -->
    <div class="si-section-title">成交记录</div>

    <!-- 成交记录列表 -->
    <div class="si-list">
      <div v-for="(r, i) in records" :key="i" class="si-card"
           :style="{ top: (215 + i * 81) + 'px' }">
        <div class="si-card-name">风雪山神庙 #{{ r.no }}/1000</div>
        <div class="si-card-price">￥{{ r.price }}</div>
        <div class="si-card-date">{{ r.date }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const records = [
  { no: '719', price: '499.00', date: '2026-11-24 09:14:21' },
  { no: '110', price: '1000.00', date: '2026-11-23 14:24:17' },
  { no: '356', price: '1000.00', date: '2026-11-19 17:27:16' },
  { no: '981', price: '1000.00', date: '2026-11-16 14:21:07' },
  { no: '673', price: '1000.00', date: '2026-11-15 13:50:48' },
  { no: '419', price: '1000.00', date: '2026-11-14 13:32:33' },
  { no: '719', price: '1000.00', date: '2026-11-13 16:46:06' },
  { no: '981', price: '1000.00', date: '2026-11-13 13:01:27' },
  { no: '110', price: '1000.00', date: '2026-11-12 10:15:33' },
  { no: '356', price: '1000.00', date: '2026-11-11 08:42:19' },
  { no: '673', price: '1000.00', date: '2026-11-10 16:20:05' },
  { no: '419', price: '1000.00', date: '2026-11-09 11:33:47' }
]
</script>

<style scoped>
.si-page { position: relative; width: 100%; min-height: 100vh; background: #f4f6fa; }

.si-back { position: absolute; left: 13px; top: 15px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; z-index: 2; }
.si-back img { width: 8px; height: 14px; }
.si-title { position: absolute; left: 50%; transform: translateX(-50%); top: 10px; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; z-index: 2; }

.si-thumb { position: absolute; left: 36px; top: 75px; width: 65px; height: 65px; border-radius: 6px; overflow: hidden; }
.si-thumb img { width: 100%; height: 100%; object-fit: cover; }
.si-name { position: absolute; left: 111px; top: 97px; font-size: 14px; color: #000; line-height: 20px; }

/* 行情数据：两列两行 */
.si-q-label { position: absolute; left: 250px; top: 68px; width: 50px; font-size: 10px; color: #999; line-height: 15px; }
.si-q-val { position: absolute; left: 250px; top: 87px; width: 50px; font-size: 10px; line-height: 15px; white-space: nowrap; }
.si-q-l2, .si-q2 { left: 304px; }
.si-q-l3, .si-q3 { left: 250px; top: 112px; }
.si-q-l4, .si-q4 { left: 304px; top: 112px; }
.si-q-val.si-q3, .si-q-val.si-q4 { top: 131px; }
.si-red { color: #de1010; }
.si-green { color: #19de10; }
.si-gray { color: #999; }

/* 成交记录标题 */
.si-section-title { position: absolute; left: 18px; top: 174px; width: 200px; font-size: 15px; font-weight: 700; color: #000; line-height: 21px; }

/* 成交记录卡片：绝对定位 */
.si-list { position: relative; height: 1100px; }
.si-card { position: absolute; left: 16px; width: 358px; height: 71px; padding: 12px; box-sizing: border-box; background: rgba(61, 61, 61, 0.7); border-radius: 10px; }
.si-card-name { position: absolute; left: 12px; top: 12px; font-size: 14px; font-weight: 700; color: #000; line-height: 20px; white-space: nowrap; }
.si-card-price { position: absolute; right: 12px; top: 31px; font-size: 12px; font-weight: 700; color: #000; }
.si-card-date { position: absolute; left: 12px; top: 42px; font-size: 12px; color: #999; line-height: 17px; }
</style>
