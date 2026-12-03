<template>
  <div class="sd-page">
    <!-- 顶部导航 -->
    <div class="sd-navbar">
      <div class="sd-back" @click="goBack"></div>
      <div class="sd-title">合成活动</div>
      <div class="sd-rule">合成规则</div>
    </div>

    <!-- 英雄区 -->
    <div class="sd-hero">
      <div class="sd-frame"></div>
      <div class="sd-goods-name">藏品名称</div>
      <div class="sd-tag"><span>数字艺术</span></div>
    </div>

    <!-- 合成材料区 -->
    <div class="sd-materials">
      <div class="sd-materials-title">合成材料</div>
    </div>

    <!-- 底部按钮 -->
    <div class="sd-footer">
      <div class="sd-submit">立即合成</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.sd-page {
  position:relative; min-height:100vh; background:#000;
  background-image:url('/images/myCollection/product-bg.png');
  background-size:100% auto; background-repeat:no-repeat; background-position:top center;
}

.sd-navbar { position:relative; height:44px; }
.sd-back {
  position:absolute; left:13px; top:11px; width:18px; height:18px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.sd-title {
  position:absolute; left:91px; top:12px; width:208px;
  text-align:center; font-size:15px; font-weight:700; color:#fff; line-height:20px;
}
.sd-rule {
  position:absolute; left:297px; top:10px; width:80px; height:24px;
  border-radius:12px; background:rgba(255,255,255,.12);
  display:flex; align-items:center; justify-content:center;
  font-size:11px; color:#fff;
}

.sd-hero { position:relative; height:332px; }
.sd-frame {
  position:absolute; left:90px; top:34px; width:210px; height:210px;
  border-radius:29px;
  background:url('/images/myCollection/detail-frame-bg.png') center/100% 100% no-repeat;
}
.sd-goods-name {
  position:absolute; left:163px; top:260px; width:64px;
  text-align:center; font-size:16px; font-weight:700; color:#fff; line-height:19px;
}
.sd-tag {
  position:absolute; left:169px; top:292px; width:52px; height:16px;
  border-radius:4px; background:rgba(255,255,255,.18);
  display:flex; align-items:center; justify-content:center;
}
.sd-tag span { font-size:10px; color:#d5d5d5; }

.sd-materials {
  position:absolute; left:0; top:376px; width:390px; height:270px;
  border-radius:26px 26px 0 0;
  background:linear-gradient(0deg,#000,#222);
}
.sd-materials-title {
  position:absolute; left:16px; top:22px;
  font-size:15px; font-weight:600; color:#fff;
}

.sd-footer {
  position:absolute; left:0; bottom:0; width:390px; height:88px;
  background:#1e1e1e; padding:20px; box-sizing:border-box;
}
.sd-submit {
  width:351px; height:49px; border-radius:8px;
  background:#fcc82b;
  display:flex; align-items:center; justify-content:center;
  font-size:15px; font-weight:600; color:#000;
}
</style>
