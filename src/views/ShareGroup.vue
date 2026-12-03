<template>
  <div class="sg-page">
    <div class="sg-navbar">
      <div class="sg-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
      <div class="sg-title">分享</div>
    </div>

    <div class="sg-body">
      <div class="sg-topbar">
        <div class="sg-topbar-left">
          <span>分享社群，已获得 </span><span class="sg-num">0</span><span> 积分 </span>
        </div>
        <div class="sg-topbar-btn">分享图片</div>
      </div>

      <div class="sg-upload-label">上传图片:</div>
      <div class="sg-upload-box"></div>
      <div class="sg-upload-tip">上传截图，图片大小限制5M内，数量3张</div>

      <div class="sg-table-head">
        <span class="sg-th1">日期</span>
        <span class="sg-th2">上传图片数量</span>
        <span class="sg-th3">审核结果</span>
      </div>

      <div class="sg-rule-card">
        <div class="sg-rule-title">分享社群规则</div>
        <div class="sg-rule-body">
          <p>1.111</p>
          <p>2.222</p>
        </div>
      </div>

      <div class="sg-submit">提交</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.sg-page { position: relative; width: 100%; min-height: 844px; background: #f5f5f5; }

.sg-navbar { position: absolute; left: 0; top: 0; width: 100%; height: 44px; background: #fff; z-index: 1; }
.sg-back { position: absolute; left: 13px; top: 12px; width: 8px; height: 14px; }
.sg-back img { width: 8px; height: 14px; }
.sg-title { position: absolute; left: 50%; transform: translateX(-50%); top: 8px; width: 250px; height: 30px; text-align: center; font-size: 16px; font-weight: 700; color: #000; line-height: 30px; }

.sg-body { position: absolute; left: 0; top: 44px; width: 100%; }
.sg-topbar { position: absolute; left: 16px; top: 16px; width: 358px; height: 56px; box-sizing: border-box; background: #302922; padding: 12px 20px; border-radius: 20px; display: flex; align-items: center; justify-content: space-between; }
.sg-topbar-left { font-size: 14px; color: #666; line-height: 20px; }
.sg-num { color: #f4f6fa; margin: 0 6px; }
.sg-topbar-btn { border: 1px solid transparent; border-radius: 8px; padding: 6px; font-size: 14px; color: #f4f6fa; line-height: 20px; }

.sg-upload-label { position: absolute; left: 16px; top: 88px; width: 358px; height: 21px; font-size: 15px; color: #4a4a4a; line-height: 21px; }
.sg-upload-box { position: absolute; left: 16px; top: 125px; width: 83px; height: 83px; background: #e5e5e5; border-radius: 12px; }
.sg-upload-tip { position: absolute; left: 16px; top: 224px; width: 358px; height: 20px; font-size: 14px; color: #999; line-height: 20px; }

.sg-table-head { position: absolute; left: 16px; top: 260px; width: 358px; height: 17px; font-size: 12px; color: #979997; }
.sg-th1 { position: absolute; left: 0; top: 0; width: 125.3px; text-align: center; }
.sg-th2 { position: absolute; left: 161.1px; top: 0; width: 89.5px; text-align: center; }
.sg-th3 { position: absolute; left: 286.4px; top: 0; width: 71.6px; text-align: center; }

.sg-rule-card { position: absolute; left: 16px; top: 298px; width: 358px; height: 103px; box-sizing: border-box; background: #302922; padding: 15px; border-radius: 20px; }
.sg-rule-title { font-size: 15px; color: #000; line-height: 21px; margin-bottom: 12px; }
.sg-rule-body p { margin: 0; font-size: 14px; color: #666; line-height: 20px; }

.sg-submit { position: absolute; left: 16px; top: 417px; width: 358px; height: 45px; box-sizing: border-box; background: #141416; padding: 12px 0; color: #fff; font-size: 15px; text-align: center; line-height: 21px; }
</style>
