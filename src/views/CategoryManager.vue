<template>
  <div class="cm-page">
    <!-- 顶部导航 -->
    <div class="cm-navbar">
      <div class="cm-back" @click="goBack"></div>
      <div class="cm-title">分类</div>
      <div class="cm-confirm">确认</div>
    </div>

    <!-- 我的分类 -->
    <div class="cm-section-label">我的分类</div>
    <div class="cm-pills">
      <div class="cm-pill">我的关注</div>
      <div class="cm-pill">推荐</div>
      <div class="cm-pill">全部</div>
    </div>

    <!-- 其他分类 -->
    <div class="cm-section-label cm-other">其他分类</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.cm-page { position: relative; width: 100%; min-height: 100vh; background: #fff; overflow: hidden; }

.cm-navbar { position: relative; height: 44px; background: #fff; }
.cm-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%; cursor: pointer;
}
.cm-title {
  position: absolute; left: 0; top: 10px; width: 100%; height: 25px;
  text-align: center; line-height: 25px; font-size: 17px; font-weight: 700; color: #000;
}
.cm-confirm {
  position: absolute; right: 13px; top: 15px; font-size: 12px; color: #555;
}

.cm-section-label {
  position: absolute; left: 16px; top: 60px; width: 358px; height: 20px;
  font-size: 14px; color: #555; line-height: 20px;
}
.cm-other { top: 154px; }

.cm-pills { position: absolute; left: 16px; top: 86px; display: flex; gap: 6px; }
.cm-pill {
  width: 110px; height: 36px; line-height: 36px; text-align: center;
  font-size: 14px; color: #555; background: #f4f6fa; border-radius: 44px;
}
</style>
