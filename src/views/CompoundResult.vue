<template>
  <div class="cs-page">
    <!-- 顶部导航 -->
    <div class="cs-navbar">
      <div class="cs-back" @click="goBack"></div>
      <div class="cs-title">合成结果</div>
    </div>

    <!-- 中央成功图（含"合成成功"文字） -->
    <div class="cs-hero">
      <img src="/images/compound/result_box.png" />
    </div>

    <!-- 底部按钮 -->
    <div class="cs-footer">
      <div class="cs-btn cs-btn-black" @click="goCollection">我的藏品</div>
      <div class="cs-btn cs-btn-blue" @click="goAgain">再合一次</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const goCollection = () => router.push('/pages/myCollection/myCollection')
const goAgain = () => router.push('/pages/compound/compound')
</script>

<style scoped>
.cs-page { position:relative; min-height:100vh; background:#f7f7f7; }

.cs-navbar { position:relative; height:57px; background:transparent; }
.cs-back {
  position:absolute; left:18px; top:20px; width:25px; height:37px;
  background:transparent; cursor:pointer;
}
.cs-title {
  position:absolute; left:30px; top:28px; width:331px;
  font-size:16px; color:#111; line-height:22px;
}

.cs-hero { position:relative; height:400px; }
.cs-hero img {
  position:absolute; left:33px; top:47px; width:325px; height:286px;
}

.cs-footer {
  position:absolute; left:0; bottom:0; width:390px; height:61px;
  background:#f7f7f7; padding:8px 18px; box-sizing:border-box;
  display:flex; justify-content:space-between; align-items:center;
}
.cs-btn {
  width:173px; height:45px; border-radius:9px;
  display:flex; align-items:center; justify-content:center;
  font-size:15px; font-weight:600; color:#fff;
}
.cs-btn-black { background:#0e0f12; }
.cs-btn-blue { background:#0018ff; }
</style>
