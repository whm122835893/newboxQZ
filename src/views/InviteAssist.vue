<template>
  <div class="ia-page">
    <div class="ia-navbar">
      <div class="ia-back" @click="goBack"><img src="/images/common/back_btn.png" /></div>
      <div class="ia-title">邀请好友助力</div>
    </div>

    <div class="ia-invite-btn">邀请</div>

    <div class="ia-darkbar">
      <span>您已成功获得助力</span><span class="ia-num">0</span><span>次</span>
    </div>

    <div class="ia-inner">
      <div class="ia-table-head">
        <span class="ia-c1">日期</span>
        <span class="ia-c2">用户类型</span>
        <span class="ia-c3">为您助力用户</span>
        <span class="ia-c4">结果</span>
      </div>
      <div class="ia-empty">
        <div class="ia-empty-icon">&#xe62f;</div>
        <div class="ia-empty-text">数据为空</div>
      </div>
    </div>

    <div class="ia-rule-card">
      <div class="ia-rule-title"><span class="ia-rule-icon"></span>助力规则</div>
      <div class="ia-rule-body">
        <p>1、抽签用户通过分享图片邀请好友，被邀请新用户注册并参与该藏品抽签，邀请成功后邀请用户即可获得1次助力；</p>
        <p>2、每邀请一个新用户可以获得一个抽签码；</p>
        <p>3、助力获得的抽签次数，只能用于该藏品抽签，不能用于其它藏品。</p>
      </div>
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
.ia-page { position: relative; width: 100%; min-height: 844px; background: #f5f5f5; }

.ia-navbar { position: absolute; left: 0; top: 0; width: 100%; height: 44px; background: #fff; z-index: 1; }
.ia-back { position: absolute; left: 13px; top: 12px; width: 8px; height: 14px; }
.ia-back img { width: 8px; height: 14px; }
.ia-title { position: absolute; left: 50%; transform: translateX(-50%); top: 8px; width: 250px; height: 30px; text-align: center; font-size: 16px; font-weight: 700; color: #000; line-height: 30px; }

.ia-invite-btn { position: absolute; left: 16px; top: 70px; width: 358px; height: 47px; box-sizing: border-box; background: #ff7800; border-radius: 23px; color: #fff; font-size: 15px; font-weight: 600; text-align: center; line-height: 47px; padding: 0 10px; }

.ia-darkbar { position: absolute; left: 16px; top: 132px; width: 358px; height: 50px; box-sizing: border-box; background: #302922; padding: 15px; border-radius: 20px; text-align: center; font-size: 14px; color: #666; line-height: 20px; }
.ia-num { color: #f4f6fa; margin: 0 6px; }

.ia-inner { position: absolute; left: 16px; top: 198px; width: 358px; }
.ia-table-head { position: absolute; left: 16px; top: 0; width: 326px; height: 17px; font-size: 12px; color: #979997; }
.ia-c1 { position: absolute; left: 0; top: 0; width: 65.2px; text-align: center; }
.ia-c2 { position: absolute; left: 65.2px; top: 0; width: 81.5px; text-align: center; }
.ia-c3 { position: absolute; left: 146.7px; top: 0; width: 114.1px; text-align: center; }
.ia-c4 { position: absolute; left: 260.8px; top: 0; width: 65.2px; text-align: center; }

.ia-empty { position: absolute; left: 16px; top: 33px; width: 326px; height: 120px; display: flex; flex-direction: column; align-items: center; }
.ia-empty-icon { font-family: 'uicon-iconfont'; font-size: 90px; line-height: 90px; color: #c0c4cc; }
.ia-empty-text { font-size: 14px; color: #c0c4cc; line-height: 20px; }

.ia-rule-card { position: absolute; left: 16px; top: 372px; width: 358px; height: 192px; box-sizing: border-box; background: #302922; padding: 16px 15px 15px; border-radius: 20px; }
.ia-rule-title { display: flex; align-items: center; font-size: 16px; font-weight: 700; color: #4a4a4a; line-height: 24px; margin-bottom: 12px; }
.ia-rule-icon { display: inline-block; width: 15px; height: 15px; margin-right: 10px; }
.ia-rule-body p { margin: 0; font-size: 15px; color: #4a4a4a; line-height: 21px; }
</style>
