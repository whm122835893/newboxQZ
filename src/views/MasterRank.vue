<template>
  <div class="mr-page">
    <div class="mr-navbar">
      <div class="mr-back" @click="goBack"><img src="/images/notice/back_btn.png" /></div>
      <div class="mr-title">大师动态</div>
    </div>

    <div class="mr-list">
      <div class="mr-item" v-for="(it, i) in items" :key="i">
        <div class="mr-dot"></div>
        <div class="mr-item-body">
          <div class="mr-user-row">
            <img class="mr-avatar" src="/images/rank/master-avatar.jpg" />
            <span class="mr-name">{{ it.name }}</span>
            <span class="mr-time">{{ it.time }}</span>
          </div>
          <div class="mr-card">
            <img class="mr-cover" :src="it.cover" />
            <div class="mr-card-info">
              <div class="mr-goods">{{ it.goods }}</div>
              <div class="mr-count">{{ it.count }}</div>
            </div>
            <div class="mr-buy">去购买</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()

const TICKET = '/images/rank/ticket.jpg'
const READY = '/images/rank/ready.jpg'
const TAKEOFF = '/images/rank/takeoff.jpg'

const items = [
  { name: '富贵险中***贵险中求', time: '2026-11-27 16:25:05', goods: 'NewBox门票', count: 'x8', cover: TICKET },
  { name: 'newb***W4jJ', time: '2026-11-27 13:45:46', goods: 'NewBox门票', count: 'x5', cover: TICKET },
  { name: 'newb***F4rR', time: '2026-11-27 12:44:08', goods: 'NewBox门票', count: 'x3', cover: TICKET },
  { name: '富贵险中***贵险中求', time: '2026-11-27 10:15:51', goods: 'NewBox门票', count: 'x3', cover: TICKET },
  { name: 'NBox***Box🛫', time: '2026-11-27 08:35:15', goods: 'Are you ready？', count: 'x3', cover: READY },
  { name: 'NBox***Box🛫', time: '2026-11-27 08:34:37', goods: '起飞卡', count: 'x2', cover: TAKEOFF }
]
</script>

<style scoped>
.mr-page { position: relative; width: 100%; min-height: 100vh; background: #1a1002; }

.mr-navbar { position: absolute; left: 0; top: 0; width: 100%; height: 44px; }
.mr-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; }
.mr-back img { width: 8px; height: 14px; }
.mr-title { position: absolute; left: 50%; transform: translateX(-50%); top: 9.5px; width: 208px; text-align: center; font-size: 17px; font-weight: 700; color: #fff; line-height: 25px; white-space: nowrap; }

.mr-list { position: absolute; left: 0; top: 56px; width: 100%; }
.mr-item { position: relative; left: 16px; width: 358px; height: 110px; }
.mr-dot { position: absolute; left: 5px; top: 5px; width: 10px; height: 10px; background: #fff; border-radius: 100px; }
.mr-dot::after { content: ''; position: absolute; left: 4.5px; top: 12px; width: 1px; height: 98px; background: rgba(255,255,255,0.3); }

.mr-item-body { position: absolute; left: 22px; top: 0; width: 336px; }
.mr-user-row { position: relative; width: 336px; height: 33px; }
.mr-avatar { position: absolute; left: 0; top: 0; width: 33px; height: 33px; border-radius: 50%; }
.mr-name { position: absolute; left: 41px; top: 4.5px; font-size: 16px; color: #000; line-height: 24px; white-space: nowrap; }
.mr-time { position: absolute; left: 225.1px; top: 10px; font-size: 12px; color: #ababab; line-height: 17px; white-space: nowrap; }

.mr-card { position: relative; left: 0; top: 10px; width: 336px; height: 62px; background: #35354a; border-radius: 8px; padding: 8px 12px; box-sizing: border-box; }
.mr-cover { position: absolute; left: 12px; top: 8px; width: 46px; height: 46px; border-radius: 4px; }
.mr-card-info { position: absolute; left: 68px; top: 11px; }
.mr-goods { font-size: 14px; color: #000; line-height: 20px; white-space: nowrap; }
.mr-count { font-size: 14px; color: #000; line-height: 20px; }
.mr-buy { position: absolute; right: 12px; top: 16.5px; width: 62px; height: 29px; background: #ff7800; border-radius: 23px; color: #fff; font-size: 14px; font-weight: 600; text-align: center; line-height: 29px; }
</style>
