<template>
  <div class="forget-page">
    <!-- 返回 -->
    <div class="fp-back" @click="goBack"></div>

    <!-- 标题 -->
    <div class="fp-title">找回密码</div>
    <div class="fp-slogan">NewBox | 数字艺术平台</div>

    <!-- 手机号 -->
    <div class="fp-field fp-field-1">
      <span class="fp-label">手机号</span>
      <input class="fp-input" type="tel" placeholder="请输入手机号" maxlength="11" />
    </div>

    <!-- 验证码 -->
    <div class="fp-field fp-field-2">
      <span class="fp-label">验证码</span>
      <input class="fp-input fp-input-code" type="text" placeholder="请输入验证码" />
      <span class="fp-getcode" @click="getCode">获取验证码</span>
    </div>

    <!-- 新密码 -->
    <div class="fp-field fp-field-3">
      <span class="fp-label">新密码</span>
      <input class="fp-input fp-input-pwd1" type="password" placeholder="请输入登录密码" />
    </div>

    <!-- 确认密码 -->
    <div class="fp-field fp-field-4">
      <span class="fp-label fp-label-wide">确认密码</span>
      <input class="fp-input fp-input-pwd2" type="password" placeholder="请确认登录密码" />
    </div>

    <!-- 确认按钮 -->
    <div class="fp-btn" @click="doConfirm">确认</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const getCode = () => { /* mock：获取验证码 */ }
const doConfirm = () => { /* mock：确认重置密码 */ }
</script>

<style scoped>
.forget-page { position:relative; min-height:100vh; background:#fff; overflow:hidden; }

.fp-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
}
.fp-title {
  position:absolute; left:36px; top:122px;
  font-size:20px; font-weight:600; line-height:27px; color:#070708;
}
.fp-slogan {
  position:absolute; left:36px; top:156px;
  font-size:12px; font-weight:600; line-height:16px; color:#5d5d5d;
}

.fp-field {
  position:absolute; left:36px;
  width:318px; height:45px; border-radius:10px; background:#f7f7f7;
}
.fp-field-1 { top:205px; }
.fp-field-2 { top:262px; }
.fp-field-3 { top:319px; }
.fp-field-4 { top:376px; }
.fp-label {
  position:absolute; left:14px; top:13px;
  width:39px; font-size:13px; font-weight:600; line-height:18px; color:#000;
}
.fp-label-wide { width:52px; }
.fp-input {
  position:absolute; left:70px; top:9px;
  width:234px; height:26px;
  border:none; outline:none; background:transparent;
  font-family:inherit; font-size:12px; color:#4a4a4a; line-height:26px;
}
.fp-input-code { width:166px; }
.fp-input-pwd1 { width:234px; }
.fp-input-pwd2 { width:221px; left:83px; }
.fp-input::placeholder { color:#8b8b8b; }
.fp-getcode {
  position:absolute; right:14px; top:14px;
  font-size:12px; line-height:16px; color:#8b8b8b;
}

.fp-btn {
  position:absolute; left:36px; top:454px;
  width:317px; height:52px; border-radius:26px;
  display:flex; align-items:center; justify-content:center;
  background:#000; color:#fff;
  font-size:14px; font-weight:600; line-height:19px;
}
</style>
