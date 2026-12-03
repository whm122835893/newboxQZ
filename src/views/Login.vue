<template>
  <div class="login-page">
    <!-- 标题 -->
    <div class="lp-title">账号密码登录</div>
    <div class="lp-slogan">NewBox | 数字艺术平台</div>

    <!-- 手机号输入 -->
    <div class="lp-input">
      <span class="lp-input-icon iconfont">&#xE628;</span>
      <input class="lp-input-field" type="tel" placeholder="请输入手机号" maxlength="11" />
    </div>

    <!-- 密码输入 -->
    <div class="lp-input lp-input-pwd">
      <span class="lp-input-icon iconfont">&#xE97A;</span>
      <input class="lp-input-field lp-pwd-field" type="password" placeholder="输入你的密码" />
      <span class="lp-forget" @click="goForget">忘记密码?</span>
    </div>

    <!-- 去注册 -->
    <div class="lp-register" @click="goRegister">没有账号？去注册</div>

    <!-- 立即登录 -->
    <div class="lp-btn lp-btn-primary" @click="doLogin">立即登录</div>

    <!-- 验证码登录 -->
    <div class="lp-btn lp-btn-code" @click="goCode">验证码登录</div>

    <!-- 协议勾选 -->
    <div class="lp-agree">
      <span class="lp-checkbox" :class="{checked: agreed}" @click="agreed = !agreed">
        <span v-if="agreed" class="lp-check iconfont">&#xE807;</span>
      </span>
      <span class="lp-agree-text">登录即同意</span>
      <span class="lp-agree-link" @click="goAgreement">《用户协议》</span>
      <span class="lp-agree-sep">、</span>
      <span class="lp-agree-link" @click="goPrivacy">《隐私政策》</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const agreed = ref(true)
const goRegister = () => router.push('/pages/login/register')
const goCode = () => router.push('/pages/login/verification')
const goForget = () => router.push('/pages/login/forgetPwd')
const goAgreement = () => router.push({ path: '/pages/webview/webview', query: { url: 'https://api.art.newbox.net.cn/index/index/usageterms', name: '用户协议' } })
const goPrivacy = () => router.push({ path: '/pages/webview/webview', query: { url: 'https://api.art.newbox.net.cn/index/index/agreement', name: '隐私保护协议' } })
const doLogin = () => { /* mock：登录逻辑待实装 */ }
</script>

<style scoped>
.login-page {
  position: relative;
  min-height: 100vh;
  background: #fff;
  overflow: hidden;
}
.lp-title {
  position: absolute; left: 36px; top: 185px;
  font-size: 20px; font-weight: 600; line-height: 27px;
  color: #070708;
}
.lp-slogan {
  position: absolute; left: 36px; top: 211px;
  font-size: 12px; font-weight: 600; line-height: 16px;
  color: #5d5d5d;
}

.lp-input {
  position: absolute; left: 36px; top: 282px;
  width: 318px; height: 45px;
  background: #f7f7f7; border-radius: 10px;
}
.lp-input-pwd { top: 339px; }
.lp-input-icon {
  position: absolute; left: 14px; top: 12px;
  font-size: 20px; line-height: 20px; color: #1a1a1a;
}
.lp-input-field {
  position: absolute; left: 34px; top: 9px;
  width: 230px; height: 26px;
  border: none; outline: none; background: transparent;
  font-family: inherit; font-size: 12px; color: #4a4a4a; line-height: 26px;
}
.lp-pwd-field { width: 210px; }
.lp-input-field::placeholder { color: #8b8b8b; }
.lp-forget {
  position: absolute; right: 14px; top: 16px;
  font-size: 9px; line-height: 12px; color: #8b8b8b;
}

.lp-register {
  position: absolute; left: 36px; top: 398px;
  font-size: 12px; line-height: 16px; color: #8b8b8b;
}

.lp-btn {
  position: absolute; left: 36px;
  width: 317px; height: 52px; border-radius: 26px;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 600; line-height: 19px;
}
.lp-btn-primary { top: 456px; background: #000; color: #fff; }
.lp-btn-code { top: 524px; background: #fff; color: #000; border: 1px solid #000; }

.lp-agree {
  position: absolute; left: 70px; top: 617px;
  display: flex; align-items: center; height: 16px;
}
.lp-checkbox {
  position: relative; display: inline-block;
  width: 16px; height: 16px; border-radius: 100%;
  background: #d8d8d8; margin-right: 6px;
}
.lp-checkbox.checked { background: #000; }
.lp-check {
  position: absolute; left: 2px; top: 2px;
  font-size: 12px; line-height: 12px; color: #fff;
}
.lp-agree-text { font-size: 12px; line-height: 16px; color: #8c8c8c; }
.lp-agree-link { font-size: 12px; line-height: 16px; color: #1a1a1a; cursor: pointer; }
.lp-agree-sep { font-size: 12px; line-height: 16px; color: #8c8c8c; }
</style>
