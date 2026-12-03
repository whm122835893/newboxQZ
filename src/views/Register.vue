<template>
  <div class="reg-page">
    <!-- 返回 -->
    <div class="reg-back" @click="goBack"></div>

    <!-- 标题 -->
    <div class="reg-title">注册账号</div>
    <div class="reg-slogan">NewBox | 数字艺术平台</div>

    <!-- 手机号 -->
    <div class="reg-field reg-field-1">
      <span class="reg-label">手机号</span>
      <input class="reg-input" type="tel" placeholder="请输入手机号" maxlength="11" />
    </div>

    <!-- 验证码 -->
    <div class="reg-field reg-field-2">
      <span class="reg-label">验证码</span>
      <input class="reg-input reg-input-code" type="text" placeholder="请输入验证码" />
      <span class="reg-getcode" @click="getCode">获取验证码</span>
    </div>

    <!-- 密码 -->
    <div class="reg-field reg-field-3">
      <span class="reg-label">密码</span>
      <input class="reg-input reg-input-pwd1" type="password" placeholder="请输入密码" />
    </div>

    <!-- 邀请码 -->
    <div class="reg-field reg-field-4">
      <span class="reg-label">邀请码</span>
      <input class="reg-input reg-input-invite" type="text" placeholder="请输入邀请码" />
    </div>

    <!-- 注册按钮 -->
    <div class="reg-btn reg-btn-primary" @click="doRegister">注册</div>

    <!-- 去登录 -->
    <div class="reg-btn reg-btn-sub" @click="goLogin">去登录</div>

    <!-- 协议 -->
    <div class="reg-agree">
      <span class="reg-checkbox" :class="{checked: agreed}" @click="agreed = !agreed">
        <span v-if="agreed" class="reg-check iconfont">&#xE807;</span>
      </span>
      <span class="reg-agree-text">登录即同意</span>
      <span class="reg-agree-link" @click="goAgreement">《用户协议》</span>
      <span class="reg-agree-sep">、</span>
      <span class="reg-agree-link" @click="goPrivacy">《隐私政策》</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const agreed = ref(true)
const goBack = () => router.back()
const goLogin = () => router.push('/pages/login/login')
const goAgreement = () => router.push({ path: '/pages/webview/webview', query: { url: 'https://api.art.newbox.net.cn/index/index/usageterms', name: '用户协议' } })
const goPrivacy = () => router.push({ path: '/pages/webview/webview', query: { url: 'https://api.art.newbox.net.cn/index/index/agreement', name: '隐私保护协议' } })
const getCode = () => { /* mock：获取验证码 */ }
const doRegister = () => { /* mock：注册逻辑 */ }
</script>

<style scoped>
.reg-page { position:relative; min-height:100vh; background:#fff; overflow:hidden; }

.reg-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
}
.reg-title {
  position:absolute; left:36px; top:122px;
  font-size:20px; font-weight:600; line-height:27px; color:#070708;
}
.reg-slogan {
  position:absolute; left:36px; top:156px;
  font-size:12px; font-weight:600; line-height:16px; color:#5d5d5d;
}

.reg-field {
  position:absolute; left:36px;
  width:318px; height:45px; border-radius:10px; background:#f7f7f7;
}
.reg-field-1 { top:205px; }
.reg-field-2 { top:262px; }
.reg-field-3 { top:319px; }
.reg-field-4 { top:376px; }
.reg-label {
  position:absolute; left:14px; top:13px;
  width:39px; font-size:13px; font-weight:600; line-height:18px; color:#000;
}
.reg-input {
  position:absolute; left:70px; top:9px;
  width:234px; height:26px;
  border:none; outline:none; background:transparent;
  font-family:inherit; font-size:12px; color:#4a4a4a; line-height:26px;
}
.reg-input-code { width:166px; }
.reg-input-pwd1 { width:247px; }
.reg-input-invite { width:234px; }
.reg-input::placeholder { color:#8b8b8b; }
.reg-getcode {
  position:absolute; right:14px; top:14px;
  font-size:12px; line-height:16px; color:#8b8b8b;
}

.reg-btn {
  position:absolute; left:36px;
  width:317px; height:52px; border-radius:26px;
  display:flex; align-items:center; justify-content:center;
  font-size:14px; font-weight:600; line-height:19px;
}
.reg-btn-primary { top:454px; background:#000; color:#fff; }
.reg-btn-sub { top:518px; background:#fff; color:#000; border:1px solid #000; }

.reg-agree {
  position:absolute; left:76px; top:607px;
  display:flex; align-items:center; height:16px;
}
.reg-checkbox {
  position:relative; display:inline-block;
  width:16px; height:16px; border-radius:100%;
  background:#d8d8d8; margin-right:6px;
}
.reg-checkbox.checked { background:#000; }
.reg-check { position:absolute; left:2px; top:2px; font-size:12px; line-height:12px; color:#fff; }
.reg-agree-text { font-size:12px; line-height:16px; color:#8c8c8c; }
.reg-agree-link { font-size:12px; line-height:16px; color:#1a1a1a; cursor:pointer; }
.reg-agree-sep { font-size:12px; line-height:16px; color:#8c8c8c; }
</style>
