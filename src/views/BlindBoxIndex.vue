<template>
  <div class="bb-page">
    <!-- 顶部导航 -->
    <div class="bb-navbar">
      <div class="bb-back" @click="goBack"></div>
      <div class="bb-title">我的盲盒</div>
    </div>

    <!-- 中央区域（账号无盲盒：空白） -->
    <div class="bb-center"></div>

    <!-- 数量 + 一键开启 -->
    <div class="bb-num">共有<span></span>个</div>
    <div class="bb-open-btn">一键开启</div>
    <div class="bb-tip">一次最多打开10个盲盒</div>

    <!-- 底部按钮 -->
    <div class="bb-bottom">
      <div class="bb-btn bb-btn-gray">立即寄售</div>
      <div class="bb-btn bb-btn-orange">逐个拆开</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.bb-page { position:relative; min-height:100vh; background:#fff; }

.bb-navbar { position:relative; height:44px; background:transparent; }
.bb-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.bb-title {
  position:absolute; left:91px; top:10px; width:208px;
  text-align:center; font-size:17px; font-weight:700; color:#000; line-height:25px;
}

.bb-center { position:relative; height:0; }

.bb-num {
  position:absolute; left:110px; top:580px; width:171px; height:28px;
  text-align:center; font-size:12px; font-weight:500; color:#333; line-height:28px;
}
.bb-num span { color:#333; }
.bb-open-btn {
  position:absolute; left:65px; top:624px; width:260px; height:45px;
  background:#ff7800; border-radius:23px;
  display:flex; align-items:center; justify-content:center;
  font-size:15px; font-weight:600; color:#fff;
}
.bb-tip {
  position:absolute; left:134px; top:677px; width:121px; height:17px;
  text-align:center; font-size:12px; color:#000; line-height:17px;
}

.bb-bottom {
  position:absolute; left:0; top:777px; width:390px; height:67px;
  padding:10px 20px; box-sizing:border-box;
  display:flex; justify-content:space-between; align-items:center;
}
.bb-btn {
  width:166px; height:47px; border-radius:26px;
  display:flex; align-items:center; justify-content:center;
  font-size:15px; font-weight:600;
}
.bb-btn-gray { background:#f1f0f0; color:#000; }
.bb-btn-orange { background:#ff7800; color:#fff; border-radius:23px; }
</style>
