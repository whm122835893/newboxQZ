<template>
  <div class="setpwd-page">
    <!-- 返回 -->
    <div class="sp-back" @click="goBack"></div>

    <!-- 标题 -->
    <div class="sp-title">设置新密码</div>
    <div class="sp-slogan">NewBox | 数字艺术平台</div>

    <!-- 新密码 -->
    <div class="sp-field sp-field-1">
      <span class="sp-label">新密码</span>
      <input class="sp-input sp-input-pwd1" type="password" placeholder="请输入新密码" />
      <span class="sp-show" @click="togglePwd1">{{ showPwd1 ? '隐藏' : '显示' }}</span>
    </div>

    <!-- 确认密码 -->
    <div class="sp-field sp-field-2">
      <span class="sp-label sp-label-wide">确认密码</span>
      <input class="sp-input sp-input-pwd2" type="password" placeholder="请再次输入新密码" />
      <span class="sp-show" @click="togglePwd2">{{ showPwd2 ? '隐藏' : '显示' }}</span>
    </div>

    <!-- 提示 -->
    <div class="sp-hint">密码内需同时包含数字、字母，长度在6-12之间</div>

    <!-- 确认按钮 -->
    <div class="sp-btn" @click="doConfirm">确认</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const showPwd1 = ref(false)
const showPwd2 = ref(false)
const goBack = () => router.back()
const togglePwd1 = () => { showPwd1.value = !showPwd1.value }
const togglePwd2 = () => { showPwd2.value = !showPwd2.value }
const doConfirm = () => { /* mock：确认设置密码 */ }
</script>

<style scoped>
.setpwd-page { position:relative; min-height:100vh; background:#fff; overflow:hidden; }
.sp-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
}
.sp-title {
  position:absolute; left:36px; top:154px;
  font-size:20px; font-weight:600; line-height:27px; color:#070708;
}
.sp-slogan {
  position:absolute; left:36px; top:188px;
  font-size:12px; font-weight:600; line-height:16px; color:#5d5d5d;
}

.sp-field {
  position:absolute; left:36px;
  width:318px; height:45px; border-radius:10px; background:#f7f7f7;
}
.sp-field-1 { top:237px; }
.sp-field-2 { top:294px; }
.sp-label {
  position:absolute; left:14px; top:12px;
  font-size:13px; font-weight:600; line-height:18px; color:#000;
}
.sp-label-wide { left:14px; }
.sp-input {
  position:absolute; left:70px; top:9px;
  height:26px; border:none; outline:none; background:transparent;
  font-family:inherit; font-size:12px; color:#4a4a4a; line-height:26px;
}
.sp-input-pwd1 { width:202px; }
.sp-input-pwd2 { left:83px; width:189px; }
.sp-input::placeholder { color:#8b8b8b; }
.sp-show {
  position:absolute; right:14px; top:14px;
  font-size:12px; line-height:16px; color:#8b8b8b;
}

.sp-hint {
  position:absolute; left:36px; top:351px;
  font-size:12px; line-height:16px; color:#8b8b8b;
}

.sp-btn {
  position:absolute; left:36px; top:400px;
  width:317px; height:52px; border-radius:26px;
  display:flex; align-items:center; justify-content:center;
  background:#000; color:#fff;
  font-size:14px; font-weight:600; line-height:19px;
}
</style>
