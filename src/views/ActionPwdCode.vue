<template>
  <div class="apc-page">
    <!-- 导航栏 -->
    <div class="apc-navbar">
      <div class="apc-back" @click="goBack"></div>
      <div class="apc-navtitle">修改操作密码</div>
    </div>

    <!-- 主体 -->
    <div class="apc-body">
      <div class="apc-tip">输入当前操作密码</div>
      <div class="apc-code">
        <div class="apc-cell" v-for="n in 6" :key="n">{{ digits[n - 1] || '' }}</div>
        <input
          class="apc-input"
          ref="codeInput"
          type="tel"
          maxlength="6"
          v-model="code"
          @input="onInput"
        />
      </div>
      <div class="apc-forget" @click="onForget">忘记密码？</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()

const code = ref('')
const codeInput = ref(null)
const digits = computed(() => code.value.split('').slice(0, 6))
const onInput = () => { code.value = code.value.replace(/\D/g, '').slice(0, 6) }
const onForget = () => { /* mock：忘记密码 */ }
onMounted(() => { nextTick(() => codeInput.value && codeInput.value.focus()) })
</script>

<style scoped>
.apc-page { position:relative; min-height:100vh; background:#fff; overflow:hidden; }

.apc-navbar { position:relative; height:44px; }
.apc-back {
  position:absolute; left:13px; top:15px;
  width:8px; height:14px;
  background:url('/images/myCollection/back_btn.png') no-repeat center/contain;
}
.apc-navtitle {
  position:absolute; left:0; right:0; top:10px;
  text-align:center; font-size:17px; font-weight:700; line-height:25px; color:#000;
}

.apc-body { position:relative; padding-top:80px; }
.apc-tip {
  margin:0 auto 24px;
  width:112px; font-size:14px; line-height:20px; color:#4a4a4a;
  text-align:center;
}
.apc-code {
  position:relative;
  width:308px; height:43px;
  margin:0 auto;
  display:flex; gap:10px;
}
.apc-cell {
  width:43px; height:43px; flex:0 0 43px;
  box-sizing:border-box;
  background:#fff; border:1px solid transparent; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
  font-size:16px; color:#4a4a4a;
}
.apc-input {
  position:absolute; left:0; top:0;
  width:308px; height:43px;
  opacity:0; border:none; outline:none;
  font-size:16px;
}
.apc-forget {
  margin:24px auto 0;
  width:50px; font-size:10px; line-height:15px; color:#4a4a4a;
  text-align:center;
}
</style>
