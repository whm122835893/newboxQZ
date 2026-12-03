<template>
  <div class="iv-page">
    <!-- 顶部导航 -->
    <div class="iv-navbar">
      <div class="iv-back" @click="goBack"></div>
      <div class="iv-nav-title">邀请好友</div>
    </div>

    <!-- 标题区 -->
    <div class="iv-heading">
      <div class="iv-h1">我的二维码</div>
      <div class="iv-h2">分享NewBox名片，让好友扫码加入</div>
    </div>

    <!-- 二维码卡片（背景为合成海报） -->
    <div class="iv-card">
      <div class="iv-avatar"></div>
      <div class="iv-nickname">newboxXftWThdn</div>
      <div class="iv-invitecode"><span>邀请码 L89822468</span></div>
      <div class="iv-qrcode"><img src="/images/invitation/qrcode.png" /></div>
    </div>

    <!-- 助力好友卡片 -->
    <div class="iv-assist-card">
      <div class="iv-assist-title">助力好友</div>
      <div class="iv-assist-row">
        <input class="iv-assist-input" placeholder="填邀请码，助好友" />
        <div class="iv-assist-btn"><span>去助力</span></div>
      </div>
    </div>

    <!-- 底部按钮 -->
    <div class="iv-actions">
      <div class="iv-action iv-action-download">
        <img src="/images/invitation/invite-download.png" />
        <span>下载图片</span>
      </div>
      <div class="iv-action iv-action-link">
        <img src="/images/invitation/invite-link.png" />
        <span>复制链接</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.iv-page {
  position: relative; width: 100%; min-height: 100vh;
  background: url('/images/invitation/invite-bg.png') no-repeat top center / 100% auto;
  background-color: #f7f7f7;
  overflow: hidden;
}
.iv-navbar { position: relative; height: 44px; }
.iv-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%; cursor: pointer;
}
.iv-nav-title {
  position: absolute; left: 0; top: 0; width: 390px; height: 44px;
  text-align: center; line-height: 44px; font-size: 17px; font-weight: 700; color: #000;
}
.iv-heading { position: relative; margin: 35px 19px 0; }
.iv-h1 { font-size: 21px; font-weight: 600; color: #000; line-height: 25.2px; }
.iv-h2 { margin-top: 13px; font-size: 12px; color: #afafaf; line-height: 14.4px; }

/* 二维码卡片：背景 377×559 居中，容器 390 宽 */
.iv-card {
  position: relative; margin-top: 16px; width: 390px; height: 559px;
  background: url('/images/invitation/invite-card-bg.png') no-repeat center / 377px 559px;
}
.iv-avatar {
  position: absolute; left: 36px; top: 474px; width: 39px; height: 39px;
  border-radius: 9px; background: url('/images/leaderboard/logo.png') no-repeat center / cover;
}
.iv-nickname {
  position: absolute; left: 88px; top: 469.2px; font-size: 14px; font-weight: 600; color: #232323; line-height: 16.8px;
}
.iv-invitecode {
  position: absolute; left: 88px; top: 490px; width: 95px; height: 22px;
  background: #989898; border-radius: 4px;
  display: flex; align-items: center; justify-content: center;
}
.iv-invitecode span { font-size: 9px; color: #fff; }
.iv-qrcode {
  position: absolute; left: 291px; top: 461px; width: 49px; height: 49px;
  background: #fff; border-radius: 4px; padding: 2px; box-sizing: border-box;
}
.iv-qrcode img { width: 100%; height: 100%; object-fit: contain; }

/* 助力好友卡片 */
.iv-assist-card {
  position: relative; margin: 12px 12px 0; width: 366px; height: 99px;
  box-sizing: border-box; padding: 12px; background: #fff; border-radius: 12px;
}
.iv-assist-title { font-size: 14px; color: #212121; line-height: 20px; }
.iv-assist-row {
  position: relative; margin-top: 8px; height: 49px;
  background: #f7f8fa; border-radius: 8px; display: flex; align-items: center;
}
.iv-assist-input {
  position: absolute; left: 12px; width: 255px; height: 24px;
  border: none; outline: none; background: transparent;
  font-size: 13px; color: #333;
}
.iv-assist-input::placeholder { color: #b0b0b0; }
.iv-assist-btn {
  position: absolute; right: 6px; width: 71px; height: 37px;
  background: #c2c5cc; border-radius: 6px;
  display: flex; align-items: center; justify-content: center;
}
.iv-assist-btn span { font-size: 13px; color: #fff; }

/* 底部按钮 */
.iv-actions {
  position: relative; margin: 12px 33px 0; height: 38px;
  display: flex; justify-content: space-between;
}
.iv-action {
  width: 141px; height: 38px; border-radius: 9px;
  display: flex; align-items: center; justify-content: center; gap: 6px;
}
.iv-action img { width: 16px; height: 17px; object-fit: contain; }
.iv-action span { font-size: 11px; font-weight: 600; }
.iv-action-download { background: #242424; }
.iv-action-download span { color: #fff; }
.iv-action-link { background: #ffca25; }
.iv-action-link span { color: #000; }
</style>
