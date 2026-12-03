<template>
  <div class="b2-page">
    <!-- 顶部导航 -->
    <div class="b2-navbar">
      <div class="b2-back" @click="goBack"></div>
      <div class="b2-title">盲盒结果</div>
    </div>

    <!-- 中央内容（空数据） -->
    <div class="b2-content">
      <div class="b2-sn">藏品编号：#</div>
    </div>

    <!-- 底部按钮 -->
    <div class="b2-footer">
      <div class="b2-btn b2-btn-gray" @click="goCollection">我的数字藏品</div>
      <div class="b2-btn b2-btn-orange" @click="goBuy">继续购买</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const goCollection = () => router.push('/pages/myCollection/myCollection')
const goBuy = () => router.push('/')
</script>

<style scoped>
.b2-page { position:relative; min-height:100vh; background:#fff; }

.b2-navbar { position:relative; height:44px; background:transparent; }
.b2-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.b2-title {
  position:absolute; left:91px; top:10px; width:208px;
  text-align:center; font-size:17px; font-weight:700; color:#000; line-height:25px;
}

.b2-content { position:relative; height:193px; }
.b2-sn {
  position:absolute; left:162px; top:58px; width:80px;
  text-align:center; font-size:12px; color:#999; line-height:17px;
  white-space:nowrap;
}

.b2-footer {
  position:absolute; left:0; bottom:0; width:390px; height:88px;
  background:#fff; padding:21px 20px 20px; box-sizing:border-box;
  display:flex; justify-content:space-between; align-items:flex-start;
}
.b2-btn {
  width:166px; height:47px; border-radius:26px;
  display:flex; align-items:center; justify-content:center;
  font-size:15px; font-weight:600;
}
.b2-btn-gray { background:#f1f0f0; color:#000; }
.b2-btn-orange { background:#ff7800; color:#fff; border-radius:23px; }
</style>
