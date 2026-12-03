<template>
  <div class="service-page">
    <!-- 头部：源站标题为"加入社群" -->
    <div class="s-header">
      <div class="s-back" @click="goBack"></div>
      <div class="s-title">加入社群</div>
    </div>

    <div class="s-welcome">欢迎加入NewBox官方社群!</div>
    <div class="s-desc">以下是NewBox的官方社群，点击二维码图片保存到相册，QQ扫码入群，如果遇到二维码失效或者无法加入请更换其他群或者联系官方客服!</div>
    <div class="s-tip">点击二维码保存到手机/QQ扫码入群</div>
    <!-- 二维码区：源站 service_image 图片已 404，实际不渲染，忠实留空 -->
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.service-page { min-height:100vh; background:#f6f6f6; padding-top:56px; position:relative; }
.s-header { position:relative; height:0; }
.s-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.s-title {
  position:absolute; left:0; right:0; top:-41.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}

.s-welcome {
  position:absolute; left:0; right:0; top:86px;
  text-align:center; font-size:20px; font-weight:400; line-height:27px; color:#262626;
}
.s-desc {
  position:absolute; left:24px; right:24px; top:149px;
  text-align:center; font-size:14px; font-weight:400; line-height:24px; color:#f52e39;
}
.s-tip {
  position:absolute; left:0; right:0; top:234px;
  text-align:center; font-size:12px; font-weight:400; line-height:21px; color:#686868;
}
</style>
