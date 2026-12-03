<template>
  <div class="cs-page">
    <div class="cs-navbar">
      <div class="cs-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
      <div class="cs-title">分享</div>
    </div>

    <div class="cs-body">
      <div class="cs-topbar">
        <div class="cs-topbar-left">
          <span>您已成功获得助力 </span><span class="cs-num">0</span><span> 次 </span>
        </div>
        <div class="cs-topbar-btn">分享图片</div>
      </div>

      <div class="cs-upload-label">上传图片:</div>
      <div class="cs-upload-box"></div>
      <div class="cs-upload-tip">上传截图，图片大小限制5M内，数量3张</div>

      <div class="cs-table-head">
        <span class="cs-th1">日期</span>
        <span class="cs-th2">上传图片数量</span>
        <span class="cs-th3">审核结果</span>
      </div>

      <div class="cs-empty">
        <div class="cs-empty-icon">&#xe62f;</div>
        <div class="cs-empty-text">暂无分享记录</div>
      </div>

      <div class="cs-rule-card">
        <div class="cs-rule-title"><span class="cs-rule-icon"></span>分享社群规则</div>
        <div class="cs-rule-body">
          <p>1、分享图片到150以上的数藏群，截图并上传；</p>
          <p>2、由后台工作人员审核通过后，可获得抽签码；</p>
          <p>3、提交成功后，我们的工作人员将尽快审核，敬请期待</p>
        </div>
      </div>
    </div>

    <div class="cs-footer">
      <div class="cs-submit">提交</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
@font-face {
  font-family: 'uicon-iconfont';
  src: url('/fonts/uicon-iconfont.ttf') format('truetype');
}
.cs-page { position: relative; width: 100%; min-height: 844px; background: #f5f5f5; }

.cs-navbar { position: absolute; left: 0; top: 0; width: 100%; height: 44px; background: #fff; z-index: 1; }
.cs-back { position: absolute; left: 13px; top: 12px; width: 8px; height: 14px; z-index: 2; }
.cs-back img { width: 8px; height: 14px; }
.cs-title { position: absolute; left: 50%; transform: translateX(-50%); top: 7px; width: 250px; height: 30px; text-align: center; font-size: 16px; font-weight: 700; color: #000; line-height: 30px; }

.cs-body { position: relative; width: 100%; }
.cs-topbar { position: absolute; left: 16px; top: 60px; width: 358px; height: 56px; box-sizing: border-box; background: #302922; padding: 12px 20px; border-radius: 20px; display: flex; align-items: center; justify-content: space-between; }
.cs-topbar-left { font-size: 14px; color: #666; line-height: 20px; }
.cs-num { color: #f4f6fa; margin: 0 6px; }
.cs-topbar-btn { border: 1px solid transparent; border-radius: 8px; padding: 6px; font-size: 14px; color: #f4f6fa; line-height: 20px; }

.cs-upload-label { position: absolute; left: 16px; top: 132px; width: 358px; height: 21px; font-size: 15px; color: #4a4a4a; line-height: 21px; }
.cs-upload-box { position: absolute; left: 16px; top: 169px; width: 83px; height: 83px; background: #e5e5e5; border-radius: 12px; }
.cs-upload-tip { position: absolute; left: 16px; top: 268px; width: 358px; height: 20px; font-size: 14px; color: #999; line-height: 20px; }

.cs-table-head { position: absolute; left: 16px; top: 304px; width: 358px; height: 17px; font-size: 12px; color: #979997; }
.cs-th1 { position: absolute; left: 0; top: 0; width: 125.3px; text-align: center; }
.cs-th2 { position: absolute; left: 161.1px; top: 0; width: 89.5px; text-align: center; }
.cs-th3 { position: absolute; left: 286.4px; top: 0; width: 71.6px; text-align: center; }

.cs-empty { position: absolute; left: 16px; top: 357px; width: 358px; height: 120px; display: flex; flex-direction: column; align-items: center; }
.cs-empty-icon { font-family: 'uicon-iconfont'; font-size: 90px; line-height: 90px; color: #c0c4cc; }
.cs-empty-text { font-size: 14px; color: #c0c4cc; line-height: 20px; margin-top: 0; }

.cs-rule-card { position: absolute; left: 16px; top: 503px; width: 358px; height: 150px; box-sizing: border-box; background: #302922; padding: 16px 15px 15px; border-radius: 20px; }
.cs-rule-title { display: flex; align-items: center; font-size: 16px; font-weight: 700; color: #4a4a4a; line-height: 24px; margin-bottom: 12px; }
.cs-rule-icon { display: inline-block; width: 15px; height: 15px; margin-right: 10px; }
.cs-rule-body p { margin: 0; font-size: 15px; color: #4a4a4a; line-height: 21px; }

.cs-footer { position: absolute; left: 0; top: 747px; width: 100%; height: 97px; background: #f5f5f5; padding-top: 35px; box-sizing: border-box; }
.cs-submit { margin-left: 19.5px; width: 352px; height: 47px; background: #ff7800; border-radius: 23px; color: #fff; font-size: 15px; font-weight: 600; text-align: center; line-height: 47px; }
</style>
