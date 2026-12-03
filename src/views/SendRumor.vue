<template>
  <div class="sr-page">
    <!-- 顶部栏 -->
    <div class="sr-topbar">
      <div class="sr-cancel" @click="goBack">取消</div>
      <div class="sr-publish">发表</div>
    </div>

    <!-- 内容输入框 -->
    <div class="sr-textarea-wrap">
      <textarea class="sr-textarea" placeholder="请输入内容"></textarea>
    </div>

    <!-- 照片上传占位 -->
    <div class="sr-upload">
      <img class="sr-upload-icon" src="/images/notice/upload-img.png" />
      <div class="sr-upload-label">照片</div>
    </div>

    <!-- 匿名发表 -->
    <div class="sr-anon-row">
      <div class="sr-anon-label">匿名发表</div>
      <div class="sr-switch"><div class="sr-switch-knob"></div></div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.sr-page { position: relative; width: 100%; min-height: 100vh; background: #fff; }

.sr-topbar { position: relative; width: 100%; height: 44px; }
.sr-cancel { position: absolute; left: 16px; top: 12px; font-size: 14px; color: #555; line-height: 20px; }
.sr-publish { position: absolute; left: 320px; top: 7.5px; width: 54px; height: 29px; background: #ff7800; border-radius: 23px; font-size: 14px; font-weight: 600; color: #fff; text-align: center; line-height: 29px; }

.sr-textarea-wrap { position: absolute; left: 16px; top: 44px; width: 358px; height: 88px; background: #f4f6fa; border-radius: 4px; }
.sr-textarea { position: absolute; left: 9px; top: 9px; width: 340px; height: 70px; border: none; outline: none; resize: none; background: transparent; font-size: 15px; color: #303132; line-height: 22px; }
.sr-textarea::placeholder { color: #c0c4cc; }

.sr-upload { position: absolute; left: 16px; top: 148px; width: 104px; height: 104px; background: #f4f6fa; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.sr-upload-icon { width: 32px; height: 32px; }
.sr-upload-label { margin-top: 0px; font-size: 10px; color: #bababa; line-height: 15px; }

.sr-anon-row { position: absolute; left: 16px; top: 285px; display: flex; align-items: center; }
.sr-anon-label { font-size: 14px; color: #7a7a7a; line-height: 20px; }
.sr-switch { margin-left: 12px; width: 34px; height: 18px; background: #e6e6e6; border-radius: 100px; position: relative; }
.sr-switch-knob { position: absolute; left: 1px; top: 1px; width: 16px; height: 16px; background: #fff; border-radius: 50%; box-shadow: 0 1px 2px rgba(0,0,0,0.1); }
</style>
