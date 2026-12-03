<template>
  <div class="lottery-page">
    <!-- 顶部导航 -->
    <div class="lt-navbar">
      <div class="lt-back" @click="goBack"></div>
      <div class="lt-nav-title">抽奖活动</div>
    </div>

    <div class="lt-body">
      <!-- 标题行 -->
      <div class="lt-header-row">
        <div class="lt-header-text">
          <div class="lt-main-title">抽奖活动</div>
          <div class="lt-sub-title">来看看你的运气如何吧!</div>
        </div>
        <div class="lt-header-btns">
          <div class="lt-btn-solid" @click="goRule"><span>规则</span></div>
          <div class="lt-btn-outline" @click="goRecord"><span>抽奖记录</span></div>
        </div>
      </div>

      <!-- 积分chip行 -->
      <div class="lt-remaining-row">
        <div class="lt-points-chip">
          <img class="lt-chip-icon" src="/images/common/common-points-icon.png" />
          <span>我的积分 0</span>
        </div>
        <div class="lt-points-chip">
          <img class="lt-chip-icon lt-chip-icon-2" src="/images/common/leaderboard-points.png" />
          <span>我的抽奖券 0</span>
        </div>
      </div>

      <!-- 娃娃机主体 -->
      <div class="lt-machine">
        <!-- 奖品预览 -->
        <div class="lt-preview-panel">
          <div class="lt-preview-head">
            <span class="lt-preview-title">奖品预览</span>
            <div class="lt-toggle" @click="showPreview = !showPreview">
              <div class="lt-toggle-knob" :style="{ marginLeft: showPreview ? 'auto' : '0' }"></div>
            </div>
          </div>
          <div class="lt-prize-scroll" v-if="showPreview">
            <div class="lt-prize-card">
              <div class="lt-prize-thumb">
                <img src="/images/lottery/prize-ticket.jpg" alt="" />
              </div>
              <div class="lt-prize-name">NewBox门票48小时返还券11.16</div>
            </div>
          </div>
        </div>

        <!-- 我的积分框 -->
        <div class="lt-machine-points">
          <span class="lt-mp-label">我的积分</span>
          <span class="lt-mp-num">0</span>
        </div>

        <!-- 抽五次 -->
        <div class="lt-draw-five">
          <span class="lt-df-title">抽五次</span>
          <span class="lt-df-sub">消耗积分0</span>
        </div>

        <!-- 抽1次 -->
        <div class="lt-draw-once">
          <span class="lt-do-title">抽1次</span>
          <span class="lt-do-sub">消耗积分0或抽奖券1</span>
        </div>
      </div>

      <!-- 中奖记录面板 -->
      <div class="lt-record-panel">
        <div class="lt-record-title">中奖记录</div>
        <div class="lt-record-item">
          <div class="lt-record-thumb">
            <img src="/images/lottery/prize-ticket.jpg" alt="" />
          </div>
          <div class="lt-record-info">
            <div class="lt-record-name">NewBox门票48小时返还券11.16</div>
            <div class="lt-record-time">已中 0</div>
          </div>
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
const goRule = () => router.push('/pages/lottery/rule')
const goRecord = () => router.push('/pages/lottery/record')
const showPreview = ref(true)
</script>

<style scoped>
.lottery-page {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: #121212;
  background-image: url('/images/lottery/lottery-bg.png');
  background-size: 100% auto;
  background-repeat: no-repeat;
  background-position: top center;
  overflow: hidden;
}

/* 顶部导航 */
.lt-navbar { position: relative; height: 44px; }
.lt-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_back_white.png') no-repeat center / 100% 100%;
  cursor: pointer;
}
.lt-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px;
  font-size: 16px; font-weight: 700; color: #fff;
}

.lt-body { position: relative; }

/* 标题行 */
.lt-header-row {
  position: relative; margin: 12px 18px 0; height: 54px;
  display: flex; align-items: flex-start; justify-content: space-between;
}
.lt-header-text { display: flex; flex-direction: column; }
.lt-main-title { font-size: 28px; font-weight: 800; color: #fff; line-height: 33.6px; }
.lt-sub-title { font-size: 12px; color: #888; line-height: 14.4px; margin-top: 6px; }
.lt-header-btns { display: flex; align-items: center; gap: 6px; }
.lt-btn-solid {
  width: 42px; height: 24px; background: #fff; border-radius: 5px;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.lt-btn-solid span { font-size: 9px; font-weight: 600; color: #121112; }
.lt-btn-outline {
  box-sizing: border-box; width: 62px; height: 24px;
  border: 1px solid #fff; border-radius: 5px;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.lt-btn-outline span { font-size: 9px; font-weight: 600; color: #fff; }

/* 积分chip行 */
.lt-remaining-row {
  position: relative; margin: 14px 18px 0; height: 27px;
  display: flex; align-items: center; gap: 8px;
}
.lt-points-chip {
  box-sizing: border-box; height: 27px; padding: 0 10px;
  background: #000; border: 1px solid #464646; border-radius: 6px;
  display: flex; align-items: center; gap: 5px;
}
.lt-chip-icon { width: 14px; height: 14px; object-fit: contain; }
.lt-points-chip span { font-size: 9px; color: #ffcb55; }

/* 娃娃机主体 */
.lt-machine {
  position: relative; margin: 14px 21px 0; width: 348px; height: 425px;
  background: url('/images/lottery/lottery-machine-bg.png') no-repeat center / 100% 100%;
}

/* 奖品预览面板 */
.lt-preview-panel {
  position: absolute; left: 14px; top: 223px; width: 320px; height: 98px;
  padding: 0 10px; box-sizing: border-box;
}
.lt-preview-head {
  height: 22px; display: flex; align-items: center; justify-content: space-between;
}
.lt-preview-title { font-size: 8px; font-weight: 500; color: #fff; }
.lt-toggle {
  width: 27px; height: 14px; background: #2a2a2a; border-radius: 7px;
  display: flex; align-items: center; padding: 2px; box-sizing: border-box;
}
.lt-toggle-knob { width: 10px; height: 10px; background: #ffcb55; border-radius: 50%; margin-left: auto; }
.lt-prize-scroll {
  margin-top: 0; width: 300px; height: 76px;
  display: flex; align-items: flex-start; overflow-x: auto;
}
.lt-prize-card {
  flex: 0 0 auto; width: 54px; height: 74px;
  background: #212120; border: 1px solid #2d2d2e; border-radius: 6px;
  padding: 5px 3px; box-sizing: border-box;
  display: flex; flex-direction: column; align-items: center;
}
.lt-prize-thumb {
  width: 29px; height: 29px; margin-top: 10px;
  background: #2a2a2a; border-radius: 5px; overflow: hidden;
}
.lt-prize-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.lt-prize-name {
  margin-top: 4px; width: 46px;
  font-size: 8px; font-weight: 500; color: #fff; line-height: 9.6px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  text-align: center;
}

/* 我的积分框 */
.lt-machine-points {
  position: absolute; left: 18px; top: 344px; width: 81px; height: 37px;
  box-sizing: border-box; border: 2px solid #393939; border-radius: 6px;
  background: #1f1f1f;
  display: flex; flex-direction: column; justify-content: center; align-items: flex-start;
  padding-left: 11px; gap: 2px;
}
.lt-mp-label { font-size: 8px; color: #ffcb55; line-height: 8px; }
.lt-mp-num { font-size: 10px; color: #ffcb55; line-height: 10px; text-align: center; }

/* 抽五次 */
.lt-draw-five {
  position: absolute; left: 130px; top: 331px; width: 88px; height: 88px;
  box-sizing: border-box;
  border: 5px solid #3a3a3a;
  border-radius: 50%;
  background: linear-gradient(#f9dda4, #e6b25b);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
}
.lt-df-title { font-size: 12px; color: #181819; line-height: 13.2px; }
.lt-df-sub { font-size: 7px; color: #464646; line-height: 7.7px; }

/* 抽1次 */
.lt-draw-once {
  position: absolute; left: 242px; top: 344px; width: 88px; height: 37px;
  background: url('/images/lottery/lottery-draw-once.png') no-repeat center / 100% 100%;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.lt-do-title { font-size: 11px; color: #181819; line-height: 12.1px; }
.lt-do-sub { font-size: 6px; color: #464646; line-height: 6.9px; }

/* 中奖记录面板 */
.lt-record-panel {
  position: relative; margin: 14px 18px 0; width: 354px;
  background: #19191a; border-radius: 13px;
  padding: 14px 12px; box-sizing: border-box;
}
.lt-record-title { font-size: 14px; font-weight: 600; color: #fff; line-height: 16.8px; }
.lt-record-item {
  margin-top: 8px; width: 330px; height: 73px;
  background: #1f1f1f; border: 2px solid #393939; border-radius: 6px;
  box-sizing: border-box; padding: 10px;
  display: flex; align-items: center;
}
.lt-record-thumb {
  flex: 0 0 auto; width: 49px; height: 49px;
  background: #2a2a2a; border-radius: 6px; overflow: hidden;
}
.lt-record-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.lt-record-info { flex: 1; min-width: 0; margin-left: 10px; display: flex; flex-direction: column; }
.lt-record-name { font-size: 9px; color: #fff; line-height: 10.8px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lt-record-time { margin-top: 6px; font-size: 6px; color: #858585; line-height: 6px; }
</style>
