<template>
  <div class="da-page">
    <div class="da-navbar">
      <img class="da-back" src="/images/common/back_btn.png" alt="" />
      <span class="da-title">APP下载</span>
    </div>
    <img class="da-btn da-btn-android" src="/images/download/download-android.png" alt="" />
    <img class="da-btn da-btn-ios" src="/images/download/download-ios.png" alt="" />
  </div>
</template>

<script setup>
</script>

<style scoped>
.da-page {
  position: relative;
  width: 100%;
  min-height: 844px;
  height: 844px;
  box-sizing: border-box;
  background-color: #f5f5f7;
  background-image: url('/images/download/download-bg.png');
  background-size: 100%;
  background-position: 50% 0%;
  background-repeat: no-repeat;
  overflow: hidden;
}
.da-navbar {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 44px;
  z-index: 2;
}
.da-back {
  position: absolute;
  left: 13px;
  top: 15px;
  width: 8px;
  height: 14px;
}
.da-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: 11px;
  font-size: 17px;
  font-weight: 500;
  color: #000;
  line-height: 24px;
  white-space: nowrap;
}
.da-btn {
  position: absolute;
  left: 83.5px;
  width: 223px;
  height: 40px;
}
.da-btn-android { top: 691px; }
.da-btn-ios { top: 751px; }
</style>
