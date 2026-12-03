<template>
  <div class="setting-page">
    <!-- 头部 -->
    <div class="set-header">
      <div class="set-back" @click="goBack"></div>
      <div class="set-title">设置</div>
    </div>

    <!-- 分组1：头像/昵称/手机号 -->
    <div class="set-group set-group-1">
      <div class="set-row" @click="goInfo">
        <span class="set-row-label">头像</span>
        <img class="set-logo" src="/images/setting/logo.png" alt="" />
        <span class="set-arrow"></span>
      </div>
      <div class="set-row" @click="goInfo">
        <span class="set-row-label">昵称</span>
        <span class="set-row-value">--</span>
        <span class="set-arrow"></span>
      </div>
      <div class="set-row set-row-last">
        <span class="set-row-label">手机号</span>
        <span class="set-row-value">--</span>
      </div>
    </div>

    <!-- 分组2：实名认证/隐私设置/登录密码/操作密码/地址管理 -->
    <div class="set-group set-group-2">
      <div class="set-row" @click="goCert"><span class="set-row-label">实名认证</span><span class="set-arrow"></span></div>
      <div class="set-row" @click="goPrivacy"><span class="set-row-label">隐私设置</span><span class="set-arrow"></span></div>
      <div class="set-row" @click="goForgetPwd"><span class="set-row-label">登录密码</span><span class="set-arrow"></span></div>
      <div class="set-row" @click="goActionPwd"><span class="set-row-label">操作密码</span><span class="set-arrow"></span></div>
      <div class="set-row set-row-last" @click="goAddress"><span class="set-row-label">地址管理</span><span class="set-arrow"></span></div>
    </div>

    <!-- 分组3：关于我们 -->
    <div class="set-group set-group-3">
      <div class="set-row set-row-last" @click="goAbout"><span class="set-row-label">关于我们</span><span class="set-arrow"></span></div>
    </div>

    <!-- 分组4：注销账号/退出登录 -->
    <div class="set-group set-group-4">
      <div class="set-row" @click="goCancellation"><span class="set-row-label">注销账号</span><span class="set-arrow"></span></div>
      <div class="set-row set-row-last" @click="showLogout = true"><span class="set-row-label">退出登录</span><span class="set-arrow"></span></div>
    </div>

    <!-- 退出登录确认弹窗（源站 w-modal） -->
    <div class="set-modal-mask" v-if="showLogout" @click.self="showLogout = false">
      <div class="set-modal">
        <div class="set-modal-title">您确定要退出当前账号吗?</div>
        <div class="set-modal-btns">
          <div class="set-modal-btn cancel" @click="showLogout = false">取消</div>
          <div class="set-modal-btn ok" @click="doLogout">确定</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const showLogout = ref(false)
const goBack = () => router.back()
const goInfo = () => router.push('/pages/my/info')
const goCert = () => router.push('/pages/certification/certification')
const goPrivacy = () => router.push('/pages/my/privacy')
const goForgetPwd = () => router.push('/pages/login/forgetPwd')
const goActionPwd = () => router.push('/pages/my/actionPwd/setPwd')
const goAddress = () => router.push('/pages/my/address/list')
const goAbout = () => router.push('/pages/my/about')
const goCancellation = () => router.push('/pages/my/cancellation')
const doLogout = () => {
  showLogout.value = false
  try { localStorage.removeItem('token') } catch (e) {}
  router.push('/pages/login/login')
}
</script>

<style scoped>
.setting-page { min-height:100vh; background:#f7f7f7; padding-top:56px; }
.set-header { position:relative; height:0; }
.set-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
}
.set-title {
  position:absolute; left:0; right:0; top:-43px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}

.set-group {
  position:relative;
  margin:0 12px;
  background:#fff; border-radius:12px; overflow:hidden;
}
.set-group-1 { height:176px; }
.set-group-2 { height:294px; margin-top:16px; }
.set-group-3 { height:58px; margin-top:12px; }
.set-group-4 { height:117px; margin-top:10px; }

.set-row {
  position:relative; height:59px;
  display:flex; align-items:center;
  padding:0 16px;
}
.set-group-1 .set-row { height:59px; }
.set-group-2 .set-row { height:59px; }
.set-group-3 .set-row { height:58px; }
.set-group-4 .set-row { height:58.5px; }
.set-row:not(.set-row-last)::after {
  content:''; position:absolute; left:16px; right:16px; bottom:0;
  height:1px; background:#f0f0f0;
}
.set-row-label { font-size:14px; font-weight:500; color:#1a1a1a; line-height:19px; }
.set-row-value { position:absolute; right:30px; font-size:14px; color:#b0b0b0; }
.set-logo { position:absolute; right:30px; width:33px; height:33px; object-fit:contain; }
.set-arrow {
  position:absolute; right:16px; top:50%; transform:translateY(-50%);
  width:6px; height:11px;
  background:url('/images/setting/arrow-right-black.png') no-repeat center/contain;
}

/* 退出登录确认弹窗 */
.set-modal-mask {
  position:fixed; inset:0; z-index:99;
  background:rgba(0,0,0,0.5);
  display:flex; align-items:center; justify-content:center;
}
.set-modal {
  width:300px; background:#fff; border-radius:16px; overflow:hidden;
}
.set-modal-title {
  padding:36px 24px 28px; text-align:center;
  font-size:15px; font-weight:500; color:#1a1a1a; line-height:21px;
}
.set-modal-btns { display:flex; border-top:1px solid #f0f0f0; }
.set-modal-btn {
  flex:1; height:48px; display:flex; align-items:center; justify-content:center;
  font-size:15px;
}
.set-modal-btn.cancel { color:#666; border-right:1px solid #f0f0f0; }
.set-modal-btn.ok { color:#ffc53d; font-weight:600; }
</style>
