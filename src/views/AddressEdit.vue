<template>
  <div class="addedit-page">
    <!-- 头部 -->
    <div class="ae-header">
      <div class="ae-back" @click="goBack"></div>
      <div class="ae-title">添加收货地址</div>
    </div>

    <!-- 表单行 -->
    <div class="ae-form">
    <div class="ae-row">
      <span class="ae-label">收货人</span>
      <input class="ae-input" type="text" placeholder="请输入姓名" v-model="form.name" />
    </div>
    <div class="ae-row">
      <span class="ae-label">手机号码</span>
      <input class="ae-input" type="tel" placeholder="请输入手机号" v-model="form.phone" />
    </div>
    <div class="ae-row" @click="chooseRegion">
      <span class="ae-label">所在地区</span>
      <span class="ae-input ae-placeholder">请选择市区</span>
    </div>
    <div class="ae-row">
      <span class="ae-label">详细地址</span>
      <input class="ae-input" type="text" placeholder="街道 小区 门牌号等" v-model="form.detail" />
    </div>

    <!-- 默认地址 -->
    <div class="ae-row ae-row-default">
      <span class="ae-label">设置默认收货地址</span>
      <div class="ae-switch" :class="{ 'ae-switch-on': form.isDefault }" @click="form.isDefault = !form.isDefault">
        <span class="ae-switch-knob"></span>
      </div>
    </div>
    </div>

    <!-- 保存 -->
    <div class="ae-save" @click="save">保存</div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const form = reactive({ name: '', phone: '', detail: '', isDefault: false })
const chooseRegion = () => {}
const save = () => {}
</script>

<style scoped>
.addedit-page { min-height:100vh; background:#f4f6fa; padding-top:56px; position:relative; }
.ae-header { position:relative; height:0; }
.ae-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.ae-title {
  position:absolute; left:0; right:0; top:-41.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}

.ae-form { margin-top:13px; }
.ae-row {
  position:relative; height:55px; margin:0 32px;
  display:flex; align-items:center;
}
.ae-row:not(.ae-row-default)::after {
  content:''; position:absolute; left:0; right:0; bottom:0;
  height:1px; background:#e5e5e5;
}
.ae-label {
  width:93px; flex-shrink:0;
  font-size:14px; font-weight:700; line-height:15px; color:#000;
  white-space:nowrap;
}
.ae-row-default .ae-label { width:120px; }
.ae-input {
  flex:1; height:20px;
  border:none; outline:none; background:transparent;
  font-size:14px; font-weight:400; color:#303133;
}
.ae-input::placeholder { color:#c0c4cc; }
.ae-placeholder { color:#c0c4cc; font-size:14px; }

.ae-row-default { margin-top:12.5px; height:44px; }
.ae-switch {
  position:absolute; right:0; top:11px;
  width:42px; height:22px;
  background:#fff; border:1px solid rgba(0,0,0,.12); border-radius:100px;
  box-sizing:border-box; cursor:pointer;
}
.ae-switch-on { background:#07c160; border-color:#07c160; }
.ae-switch-knob {
  position:absolute; left:1px; top:1px;
  width:18px; height:18px; border-radius:50%;
  background:#fff; box-shadow:0 1px 3px rgba(0,0,0,.2);
  transition:transform .2s;
}
.ae-switch-on .ae-switch-knob { transform:translateX(20px); }

.ae-save {
  position:absolute; left:16px; bottom:24px;
  width:358px; height:47px;
  border:1px solid #fff; border-radius:10px;
  background:transparent;
  text-align:center; line-height:45px;
  font-size:15px; font-weight:600; color:#fff;
  cursor:pointer;
}
</style>
