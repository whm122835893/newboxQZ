<template>
  <div class="code-page">
    <!-- 标题 -->
    <div class="code-title">验证码登录</div>
    <div class="code-slogan">NewBox | 数字艺术平台</div>

    <!-- 手机号输入 -->
    <div class="code-input">
      <span class="code-input-icon iconfont">&#xE628;</span>
      <input class="code-input-field" type="tel" placeholder="请输入手机号" maxlength="11" />
    </div>

    <!-- 获取验证码 -->
    <div class="code-btn code-btn-primary" @click="getCode">获取验证码</div>

    <!-- 账号密码登录 -->
    <div class="code-btn code-btn-sub" @click="goLogin">账号密码登录</div>

    <!-- 协议 -->
    <div class="code-agree">
      <span class="code-checkbox" :class="{checked: agreed}" @click="agreed = !agreed">
        <span v-if="agreed" class="code-check iconfont">&#xE807;</span>
      </span>
      <span class="code-agree-text">登录即同意</span>
      <span class="code-agree-link" @click="goAgreement">《用户协议》</span>
      <span class="code-agree-sep">、</span>
      <span class="code-agree-link" @click="goPrivacy">《隐私政策》</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const agreed = ref(true)
const goLogin = () => router.push('/pages/login/login')
const goAgreement = () => router.push({ path: '/pages/webview/webview', query: { url: 'https://api.art.newbox.net.cn/index/index/usageterms', name: '用户协议' } })
const goPrivacy = () => router.push({ path: '/pages/webview/webview', query: { url: 'https://api.art.newbox.net.cn/index/index/agreement', name: '隐私保护协议' } })
const getCode = () => { /* mock：获取验证码 */ }
</script>

<style scoped>
.code-page { position:relative; min-height:100vh; background:#fff; overflow:hidden; }
.code-title {
  position:absolute; left:36px; top:185px;
  font-size:20px; font-weight:600; line-height:27px; color:#070708;
}
.code-slogan {
  position:absolute; left:36px; top:219px;
  font-size:12px; font-weight:600; line-height:16px; color:#5d5d5d;
}

.code-input {
  position:absolute; left:36px; top:290px;
  width:318px; height:45px; border-radius:10px; background:#f7f7f7;
}
.code-input-icon {
  position:absolute; left:14px; top:12px;
  font-size:20px; line-height:20px; color:#1a1a1a;
}
.code-input-field {
  position:absolute; left:42px; top:9px;
  width:250px; height:26px;
  border:none; outline:none; background:transparent;
  font-family:inherit; font-size:12px; color:#4a4a4a; line-height:26px;
}
.code-input-field::placeholder { color:#8b8b8b; }

.code-btn {
  position:absolute; left:36px;
  width:317px; height:52px; border-radius:26px;
  display:flex; align-items:center; justify-content:center;
  font-size:14px; font-weight:600; line-height:19px;
}
.code-btn-primary { top:376px; background:#000; color:#fff; }
.code-btn-sub { top:440px; background:#fff; color:#000; border:1px solid #000; }

.code-agree {
  position:absolute; left:70px; top:533px;
  display:flex; align-items:center; height:16px;
}
.code-checkbox {
  position:relative; display:inline-block;
  width:16px; height:16px; border-radius:100%;
  background:#d8d8d8; margin-right:6px;
}
.code-checkbox.checked { background:#000; }
.code-check { position:absolute; left:2px; top:2px; font-size:12px; line-height:12px; color:#fff; }
.code-agree-text { font-size:12px; line-height:16px; color:#8c8c8c; }
.code-agree-link { font-size:12px; line-height:16px; color:#1a1a1a; cursor:pointer; }
.code-agree-sep { font-size:12px; line-height:16px; color:#8c8c8c; }
</style>
