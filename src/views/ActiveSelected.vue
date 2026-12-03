<template>
  <div class="as-page">
    <!-- 顶部导航 -->
    <div class="as-navbar">
      <div class="as-back" @click="goBack"></div>
      <div class="as-nav-title">活动中心</div>
    </div>

    <div class="as-body">
      <!-- 两个入口 -->
      <div class="as-entries">
        <div class="as-entry" @click="goLatest">
          <div class="as-entry-error"><span>ⓘ</span></div>
          <span class="as-entry-label">最新活动</span>
        </div>
        <div class="as-entry as-entry-2" @click="goLottery">
          <div class="as-entry-error"><span>ⓘ</span></div>
          <span class="as-entry-label">抽奖中心</span>
        </div>
      </div>

      <!-- 活动卡片 -->
      <div class="as-card">
        <div class="as-card-title">
          <div class="as-card-error"><span>ⓘ</span></div>
          <span class="as-issuer">newbox</span>
        </div>
        <div class="as-cover"><img src="/images/active/activity-cover.jpg" /></div>
        <div class="as-card-name">三次拉新</div>
        <div class="as-card-time">2025-10-23 19:00:56</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const goLatest = () => {}
const goLottery = () => router.push('/pages/lottery/lottery')
</script>

<style scoped>
.as-page { position: relative; width: 100%; min-height: 100vh; background: #f4f6fa; overflow: hidden; }
.as-navbar { position: relative; height: 44px; }
.as-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%; cursor: pointer;
}
.as-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 17px; font-weight: 700; color: #000;
}
.as-body { position: relative; }

/* 两个入口 —— 源站背景图 active-banner-bg1/2 加载失败，显示为透明，文字为白色 */
.as-entries { position: relative; margin: 16px 16px 0; height: 66px; display: flex; justify-content: space-between; }
.as-entry { position: relative; width: 170px; height: 66px; display: flex; align-items: center; }
.as-entry-error {
  position: absolute; left: 32.5px; top: 16.5px; width: 33px; height: 33px;
  display: flex; align-items: center; justify-content: center;
  color: #606266; font-size: 20px;
}
.as-entry-label { position: absolute; left: 77.5px; top: 22.5px; font-size: 15px; color: #fff; line-height: 21px; }
.as-entry-2 .as-entry-error { left: 32.5px; }

/* 活动卡片 */
.as-card {
  position: relative; margin: 28px 16px 0; width: 358px; height: 300px;
  box-sizing: border-box; padding: 12px; background: #f4f6fa; border-radius: 12px;
}
.as-card-title { position: relative; height: 16px; display: flex; align-items: center; }
.as-card-error { width: 16px; height: 16px; display: flex; align-items: center; justify-content: center; color: #606266; font-size: 13px; }
.as-issuer { margin-left: 4px; font-size: 10px; color: #555; line-height: 16px; }
.as-cover {
  position: relative; margin-top: 12px; width: 331px; height: 186px;
  display: flex; align-items: center; justify-content: center;
}
.as-cover img { max-width: 100%; max-height: 100%; object-fit: contain; }
.as-card-name { margin-top: 16px; font-size: 15px; color: #555; line-height: 21px; }
.as-card-time { margin-top: 4px; font-size: 12px; color: #7a7a7a; line-height: 17px; }
</style>
