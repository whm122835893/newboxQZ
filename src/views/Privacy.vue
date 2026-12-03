<template>
  <div class="privacy-page">
    <!-- 头部 -->
    <div class="p-header">
      <div class="p-back" @click="goBack"></div>
      <div class="p-title">隐私设置</div>
    </div>

    <!-- 开关卡片 -->
    <div class="p-card">
      <span class="p-label">对外展示排行信息</span>
      <div class="p-switch" :class="{ 'p-switch-on': showRank }" @click="toggleRank">
        <span class="p-switch-knob"></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const showRank = ref(false)
const toggleRank = () => { showRank.value = !showRank.value }
</script>

<style scoped>
.privacy-page { min-height:100vh; background:#f7f9fc; padding-top:56px; position:relative; }
.p-header { position:relative; height:0; }
.p-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.p-title {
  position:absolute; left:0; right:0; top:-41.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}

.p-card {
  position:absolute; left:20px; top:56px;
  width:350px; height:58px;
  background:#fff; border-radius:12px;
  box-sizing:border-box;
}
.p-label {
  position:absolute; left:12px; top:19px;
  font-size:14px; font-weight:400; line-height:19px; color:#212121;
}
.p-switch {
  position:absolute; right:2px; top:18px;
  width:42px; height:22px;
  background:#e6e6e6; border-radius:100px;
  transition:background .2s;
  cursor:pointer;
}
.p-switch-on { background:#07c160; }
.p-switch-knob {
  position:absolute; left:2px; top:2px;
  width:18px; height:18px; border-radius:50%;
  background:#fff; box-shadow:0 1px 3px rgba(0,0,0,.2);
  transition:transform .2s;
}
.p-switch-on .p-switch-knob { transform:translateX(20px); }
</style>
