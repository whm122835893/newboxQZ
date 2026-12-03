<template>
  <div class="tu-page">
    <!-- 顶部导航 -->
    <div class="tu-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
    <div class="tu-title">GM工会</div>

    <!-- 锁图标 + 未解锁文案 -->
    <div class="tu-lock"><img src="/images/union/lock.png" /></div>
    <div class="tu-unlock-title">您的公会未解锁</div>
    <div class="tu-unlock-sub">赶快购买公会藏品解锁您的公会吧~</div>

    <!-- 三个tab -->
    <div class="tu-tabs">
      <div class="tu-tab" :class="{ active: tabIndex === 0 }" @click="tabIndex = 0">个人权益</div>
      <div class="tu-tab" :class="{ active: tabIndex === 1 }" @click="tabIndex = 1">我的工会</div>
      <div class="tu-tab" :class="{ active: tabIndex === 2 }" @click="tabIndex = 2">申请入会</div>
    </div>

    <!-- 权益卡片 -->
    <div class="tu-card">
      <div class="tu-benefit">
        <div class="tu-benefit-icon"><img src="/images/union/b64_0_30x27.png" /></div>
        <div class="tu-benefit-body">
          <div class="tu-benefit-title">手续费减免</div>
          <div class="tu-benefit-desc">持有人可以享受消费返利1.88%，被邀请人 可以享受消费返利1%手续费;持有人还可以 额外享受所有被邀请人消费返利的0.88%。</div>
        </div>
      </div>
      <div class="tu-divider"><img src="/images/union/b64_1_318x1.png" /></div>
      <div class="tu-benefit tu-benefit-2">
        <div class="tu-benefit-icon"><img src="/images/union/d-msg.png" /></div>
        <div class="tu-benefit-body">
          <div class="tu-benefit-title">公会成员人数</div>
          <div class="tu-benefit-desc">每位公会会长最多可绑定邀请30人。</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const tabIndex = ref(0)
</script>

<style scoped>
.tu-page {
  position: relative; width: 100%; min-height: 100vh; overflow: hidden;
  background: rgb(61, 40, 28) url('/images/union/d-bg.png') 0 0/100% auto no-repeat;
}

.tu-back { position: absolute; left: 13px; top: 15px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; z-index: 2; }
.tu-back img { width: 8px; height: 14px; }
.tu-title { position: absolute; left: 50%; transform: translateX(-50%); top: 10px; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; z-index: 2; }

.tu-lock { position: absolute; left: 167px; top: 96px; width: 57px; height: 57px; }
.tu-lock img { width: 100%; height: 100%; }
.tu-unlock-title { position: absolute; left: 139px; top: 177px; width: 112px; text-align: center; font-size: 16px; font-weight: 700; color: #000; line-height: 24px; }
.tu-unlock-sub { position: absolute; left: 102px; top: 217px; width: 187px; text-align: center; font-size: 12px; font-weight: 500; color: #fcd8b1; line-height: 17px; }

/* 三个tab */
.tu-tabs { position: absolute; left: 0; top: 290px; width: 100%; height: 32px; display: flex; align-items: flex-start; }
.tu-tab { position: relative; width: 130px; text-align: center; font-size: 16px; line-height: 24px; color: #cab6a1; font-weight: 500; }
.tu-tab:first-child { margin-left: 0; }
.tu-tab.active { color: #e3a86a; font-weight: 700; }
.tu-tab.active::after { content: ''; position: absolute; left: 50%; transform: translateX(-50%); bottom: 0; width: 24px; height: 2px; background: #e3a86a; border-radius: 1px; }

/* 权益卡片 */
.tu-card { position: absolute; left: 16px; top: 359px; width: 358px; height: 250px; background: rgba(255,255,255,0.04); border-radius: 10px; box-sizing: border-box; padding: 28px 27px 0; }
.tu-benefit { display: flex; }
.tu-benefit-icon { width: 30px; height: 27px; flex: none; margin-top: 0; }
.tu-benefit-icon img { width: 100%; height: 100%; object-fit: contain; }
.tu-benefit-body { margin-left: 30px; }
.tu-benefit-title { font-size: 16px; font-weight: 700; color: #e3a86a; line-height: 24px; }
.tu-benefit-desc { margin-top: 5px; width: 244px; font-size: 12px; color: #cab6a1; line-height: 18px; }
.tu-divider { margin: 28px 0 13px; }
.tu-divider img { width: 318px; height: 1px; display: block; }
.tu-benefit-2 .tu-benefit-icon { width: 31px; height: 25px; }
.tu-benefit-2 .tu-benefit-desc { margin-top: 3px; }
</style>
