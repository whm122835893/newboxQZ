<template>
  <div class="lb-page">
    <!-- 顶部导航 -->
    <div class="lb-navbar">
      <div class="lb-back" @click="goBack"></div>
      <div class="lb-nav-title">名人堂</div>
    </div>

    <!-- 标题区 -->
    <div class="lb-heading">
      <div class="lb-h1">排行榜</div>
      <div class="lb-h2">实时更新 · 全站排名</div>
    </div>

    <!-- 领奖台 -->
    <div class="lb-podium">
      <!-- 第2名 -->
      <div class="lb-rank lb-rank-2">
        <div class="lb-avatar"><img src="/images/leaderboard/leaderboard-avatar-top2.png" /><img class="lb-logo" src="/images/leaderboard/logo.png" /></div>
        <div class="lb-name">-</div>
        <div class="lb-score"><img class="lb-flame" src="/images/leaderboard/leaderboard-points.png" /><span>-</span></div>
      </div>
      <!-- 第1名 -->
      <div class="lb-rank lb-rank-1">
        <div class="lb-avatar"><img src="/images/leaderboard/leaderboard-avatar-top1.png" /><img class="lb-logo" src="/images/leaderboard/logo.png" /></div>
        <div class="lb-name">-</div>
        <div class="lb-score"><img class="lb-flame" src="/images/leaderboard/leaderboard-points.png" /><span>-</span></div>
      </div>
      <!-- 第3名 -->
      <div class="lb-rank lb-rank-3">
        <div class="lb-avatar"><img src="/images/leaderboard/leaderboard-avatar-top3.png" /><img class="lb-logo" src="/images/leaderboard/logo.png" /></div>
        <div class="lb-name">-</div>
        <div class="lb-score"><img class="lb-flame" src="/images/leaderboard/leaderboard-points.png" /><span>-</span></div>
      </div>
    </div>

    <!-- 空状态 -->
    <div class="lb-empty"><img src="/images/common/common-empty.png" /></div>

    <!-- 我的排名底栏 -->
    <div class="lb-me">
      <div class="lb-me-rank">未上榜</div>
      <div class="lb-me-avatar"></div>
      <div class="lb-me-info">
        <div class="lb-me-name">newboxXftWThdn</div>
        <div class="lb-me-mobile">175****1293</div>
      </div>
      <div class="lb-me-score"><img class="lb-flame" src="/images/leaderboard/leaderboard-points.png" /><span>-</span></div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.lb-page {
  position: relative; width: 100%; min-height: 100vh;
  background: url('/images/leaderboard/leaderboard-bg.png') no-repeat top center / 100% auto;
  background-color: #f6f4f8;
  overflow: hidden;
}
.lb-navbar { position: relative; height: 44px; }
.lb-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%; cursor: pointer;
}
.lb-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 17px; font-weight: 700; color: #111;
}
.lb-heading { position: relative; margin: 6px 20px 0; }
.lb-h1 { font-size: 24px; font-weight: 700; color: #111; line-height: 28.8px; }
.lb-h2 { margin-top: 4px; font-size: 11px; color: #8c8c8c; line-height: 13.2px; }

/* 领奖台 */
.lb-podium { position: relative; margin-top: 16px; height: 203px; }
.lb-rank { position: absolute; display: flex; flex-direction: column; align-items: center; }
.lb-rank-2 {
  left: 21.5px; top: 10px; width: 107px; height: 159px;
  background: url('/images/leaderboard/leaderboard-bg-top2.png') no-repeat center / 100% 100%;
}
.lb-rank-1 {
  left: 136.5px; top: -22px; width: 117px; height: 191px;
  background: url('/images/leaderboard/leaderboard-bg-top1.png') no-repeat center / 100% 100%;
}
.lb-rank-3 {
  left: 261.5px; top: 9px; width: 107px; height: 160px;
  background: url('/images/leaderboard/leaderboard-bg-top3.png') no-repeat center / 100% 100%;
}
.lb-avatar { position: absolute; width: 86px; height: 88px; }
.lb-rank-2 .lb-avatar { left: 10.5px; top: 17px; }
.lb-rank-1 .lb-avatar { left: 15.5px; top: 21px; }
.lb-rank-3 .lb-avatar { left: 10.5px; top: 17px; }
.lb-avatar img { position: absolute; left: 0; top: 0; width: 86px; height: 88px; object-fit: fill; }
.lb-avatar img.lb-logo { left: 8.5px; top: 2.5px; width: 69px; height: 69px; border-radius: 50%; }
.lb-name { position: absolute; top: 103px; font-size: 11px; color: #111; line-height: 13px; }
.lb-rank-1 .lb-name { top: 106px; font-size: 12px; }
.lb-rank-3 .lb-name { top: 102px; }
.lb-score { position: absolute; top: 133px; display: flex; align-items: center; gap: 2px; font-size: 13px; color: #111; }
.lb-rank-1 .lb-score { top: 143px; font-size: 14px; }
.lb-rank-3 .lb-score { top: 134px; }
.lb-flame { width: 9px; height: 11px; object-fit: contain; }

/* 空状态 */
.lb-empty { position: absolute; left: 146px; top: 403px; width: 97px; height: 96px; }
.lb-empty img { width: 97px; height: 96px; object-fit: contain; }

/* 我的排名底栏 */
.lb-me {
  position: absolute; left: 17px; bottom: 12px; width: 356px; height: 50px;
  box-sizing: border-box; padding: 8px 12px; border-radius: 10px;
  background: linear-gradient(90deg, #feecbd 0%, #fcfafa 100%);
  display: flex; align-items: center;
}
.lb-me-rank { width: 49px; font-size: 12px; color: #111; }
.lb-me-avatar {
  width: 33px; height: 33px; border-radius: 50%;
  background: url('/images/leaderboard/logo.png') no-repeat center / cover;
}
.lb-me-info { margin-left: 10px; flex: 1; }
.lb-me-name { font-size: 13px; color: #111; line-height: 15.6px; }
.lb-me-mobile { margin-top: 2px; font-size: 10px; color: #8c8c8c; line-height: 12px; }
.lb-me-score { display: flex; align-items: center; gap: 2px; font-size: 14px; color: #111; }
</style>
