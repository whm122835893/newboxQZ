<template>
  <div class="ap-page">
    <!-- 头部 -->
    <div class="ap-header">
      <div class="ap-back" @click="goBack"></div>
      <div class="ap-title">设置操作密码</div>
    </div>

    <!-- 标题区 -->
    <div class="ap-big-title">设置操作密码</div>
    <div class="ap-brand">NewBox | 数字艺术平台</div>

    <!-- 表单 -->
    <div class="ap-field ap-field-1">
      <span class="ap-label">操作密码</span>
      <span class="ap-divider"></span>
      <input class="ap-input" type="password" placeholder="请输入6位数字" v-model="form.pwd" maxlength="6" />
    </div>
    <div class="ap-field ap-field-2">
      <span class="ap-label">确认密码</span>
      <span class="ap-divider"></span>
      <input class="ap-input" type="password" placeholder="请输入6位数字" v-model="form.pwd2" maxlength="6" />
    </div>
    <div class="ap-field ap-field-3">
      <span class="ap-label">手机号码</span>
      <span class="ap-divider"></span>
      <input class="ap-input" type="tel" placeholder="请输入手机号码" v-model="form.phone" />
    </div>
    <div class="ap-field ap-field-4">
      <span class="ap-label">验证码</span>
      <span class="ap-divider"></span>
      <input class="ap-input ap-input-code" type="text" placeholder="请输入验证码" v-model="form.code" />
      <span class="ap-getcode" @click="getCode">获取验证码</span>
    </div>

    <div class="ap-hint">请输入6位数字操作密码</div>
    <div class="ap-btn" @click="confirm">确认</div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const form = reactive({ pwd: '', pwd2: '', phone: '', code: '' })
const getCode = () => {}
const confirm = () => {}
</script>

<style scoped>
.ap-page { min-height:100vh; background:#fff; padding-top:56px; position:relative; }
.ap-header { position:relative; height:0; }
.ap-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.ap-title {
  position:absolute; left:0; right:0; top:-41.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}

.ap-big-title {
  position:absolute; left:36px; top:125px;
  font-size:20px; font-weight:600; line-height:22px; color:#070708;
}
.ap-brand {
  position:absolute; left:36px; top:156px;
  font-size:12px; font-weight:600; line-height:16px; color:#5d5d5d;
}

.ap-field {
  position:absolute; left:36px;
  width:318px; height:45px;
  background:#f7f7f7; border-radius:10px;
  box-sizing:border-box;
  display:flex; align-items:center;
}
.ap-field-1 { top:215px; }
.ap-field-2 { top:292px; }
.ap-field-3 { top:369px; }
.ap-field-4 { top:446px; }
.ap-label {
  margin-left:14px; flex-shrink:0;
  font-size:13px; font-weight:600; line-height:18px; color:#000;
}
.ap-divider {
  width:1px; height:14px; margin:0 8px;
  background:#d8d8d8; flex-shrink:0;
}
.ap-input {
  flex:1; min-width:0;
  border:none; outline:none; background:transparent;
  font-size:14px; color:#303133;
}
.ap-input::placeholder { color:#b0b0b0; }
.ap-input-code { flex:0 0 140px; }
.ap-getcode {
  position:absolute; right:14px; top:14px;
  font-size:12px; color:#000; cursor:pointer;
}

.ap-hint {
  position:absolute; left:36px; top:513px;
  font-size:12px; font-weight:400; line-height:16px; color:#8b8b8b;
}
.ap-btn {
  position:absolute; left:36.5px; top:562px;
  width:317px; height:52px;
  background:#000; border-radius:26px;
  text-align:center; line-height:52px;
  font-size:15px; color:#fff;
  cursor:pointer;
}
</style>
