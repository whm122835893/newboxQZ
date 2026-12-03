<template>
  <div class="wd-page">
    <!-- 顶部导航 -->
    <div class="wd-navbar">
      <div class="wd-back" @click="goBack"><img src="/images/notice/back_btn.png" /></div>
      <div class="wd-title">辟谣详情</div>
    </div>

    <!-- 默认头像（源站无数据时的占位，base64 已静态化） -->
    <img class="wd-avatar" src="/images/notice/wall-default-avatar.jpg" />

    <!-- 评论列表区：源站 rumor_wall/list total=0，空 -->
    <div class="wd-comment"></div>

    <!-- 底部固定评论栏 -->
    <div class="wd-action">
      <div class="wd-input-box">
        <input class="wd-input" type="text" placeholder="请输入评论内容" />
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
.wd-page { position: relative; width: 100%; min-height: 100vh; background: #f4f6fa; }

.wd-navbar { position: relative; width: 100%; height: 44px; background: #fff; }
.wd-back { position: absolute; left: 13px; top: 15px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: flex-start; z-index: 2; }
.wd-back img { width: 8px; height: 14px; }
.wd-title { position: absolute; left: 50%; transform: translateX(-50%); top: 9.5px; width: 208px; text-align: center; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; }

.wd-avatar { position: absolute; left: 32px; top: 56px; width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }
.wd-comment { position: absolute; left: 16px; top: 138px; width: 358px; }

.wd-action { position: fixed; left: 0; bottom: 0; width: 100%; height: 66px; background: #191828; display: flex; align-items: center; padding: 0 16px; }
.wd-input-box { width: 358px; height: 41px; background: #f5f5f5; border-radius: 20px; display: flex; align-items: center; padding: 0 12px; }
.wd-input { width: 100%; height: 24px; border: none; outline: none; background: transparent; font-size: 14px; color: #303132; }
.wd-input::placeholder { color: #c0c4cc; }
</style>
