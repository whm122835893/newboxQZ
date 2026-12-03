<template>
  <div class="br-page">
    <!-- 顶部导航 -->
    <div class="br-navbar">
      <div class="br-back" @click="goBack"></div>
      <div class="br-title">盲盒结果</div>
    </div>

    <!-- 中央内容（空数据：仅提示文字） -->
    <div class="br-content">
      <div class="br-hint">商品陆续从链上转入个人中心，如有延迟请耐心等待</div>
    </div>

    <!-- 底部按钮 -->
    <div class="br-footer">
      <div class="br-btn br-btn-gray" @click="goCollection">我的数字藏品</div>
      <div class="br-btn br-btn-orange" @click="goBuy">继续购买</div>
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
.br-page { position:relative; min-height:100vh; background:#fff; }

.br-navbar { position:relative; height:44px; background:transparent; }
.br-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.br-title {
  position:absolute; left:91px; top:10px; width:208px;
  text-align:center; font-size:17px; font-weight:700; color:#000; line-height:25px;
}

.br-content { position:relative; left:16px; top:0; width:358px; height:132px; border-radius:9px; }
.br-hint {
  position:absolute; left:13px; top:13px; width:332px;
  font-size:10px; color:#7a7a7a; line-height:15px;
}

.br-footer {
  position:absolute; left:0; bottom:0; width:390px; height:88px;
  background:#f4f6fa; padding:21px 20px 20px; box-sizing:border-box;
  display:flex; justify-content:space-between; align-items:flex-start;
}
.br-btn {
  width:166px; height:47px; border-radius:26px;
  display:flex; align-items:center; justify-content:center;
  font-size:15px; font-weight:600;
}
.br-btn-gray { background:#f1f0f0; color:#000; }
.br-btn-orange { background:#ff7800; color:#fff; border-radius:23px; }
</style>
