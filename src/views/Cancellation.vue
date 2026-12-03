<template>
  <div class="cancel-page">
    <!-- 头部 -->
    <div class="c-header">
      <div class="c-back" @click="goBack"></div>
      <div class="c-title">注销账号申请</div>
    </div>

    <div class="c-big-title">注销账号</div>
    <div class="c-warn1">您正在注销账号</div>
    <div class="c-warn2">请谨慎操作</div>

    <!-- 状态卡片 -->
    <div class="c-card">
      <div class="c-safe-label">帐号安全状态：</div>
      <div class="c-safe-desc">您的账号没有被盗风险及违规行为</div>
      <div class="c-safe-label c-safe-label2">帐号安全状态：</div>
      <div class="c-rules">1、无法登录； 2、所有信息将用于删除和清理（包括加入社区、账户余额、发布动态、聊天记录等）； 3、绑定手机/微信/AppleID/人脸认证等将会解绑； 4、其他不限于以上所列举的你的账号的资产和权益。</div>
    </div>

    <!-- 确认注销 -->
    <div class="c-btn" @click="confirmCancel">确认注销</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const confirmCancel = () => {}
</script>

<style scoped>
.cancel-page { min-height:100vh; background:#f8f8f9; padding-top:56px; position:relative; }
.c-header { position:relative; height:0; }
.c-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.c-title {
  position:absolute; left:0; right:0; top:-41.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}

.c-big-title {
  position:absolute; left:18px; top:56px;
  font-size:20px; font-weight:700; line-height:27px; color:#111;
}
.c-warn1 {
  position:absolute; left:0; right:0; top:99px;
  text-align:center; font-size:15px; font-weight:400; line-height:20px; color:#111;
}
.c-warn2 {
  position:absolute; left:0; right:0; top:123px;
  text-align:center; font-size:13px; font-weight:400; line-height:18px; color:#e53935;
}

.c-card {
  position:absolute; left:18px; top:161px;
  width:352px; min-height:193.6px;
  background:#fff; border-radius:13px;
  box-sizing:border-box; padding:16px;
}
.c-safe-label {
  font-size:14px; font-weight:700; line-height:19px; color:#111;
}
.c-safe-desc {
  margin-top:4px; font-size:12px; font-weight:400; line-height:16px; color:#666;
}
.c-safe-label2 { margin-top:8px; }
.c-rules {
  margin-top:6px; font-size:12px; font-weight:400; line-height:19px; color:#666;
}

.c-btn {
  position:absolute; left:17px; bottom:24px;
  width:356px; height:43px;
  background:#000; border-radius:21px;
  text-align:center; line-height:43px;
  font-size:14px; font-weight:400; color:#fff;
  cursor:pointer;
}
</style>
