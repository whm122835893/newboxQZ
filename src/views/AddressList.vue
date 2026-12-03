<template>
  <div class="addlist-page">
    <!-- 头部 -->
    <div class="al-header">
      <div class="al-back" @click="goBack"></div>
      <div class="al-title">收货地址</div>
    </div>

    <!-- 空状态 -->
    <div class="al-empty">
      <img class="al-empty-img" src="/images/common/common-empty.png" alt="" />
      <div class="al-empty-tip">暂时没有更多数据哦</div>
      <div class="al-add-btn" @click="goAdd">去添加收货地址</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const goAdd = () => router.push('/pages/my/address/edit')
</script>

<style scoped>
.addlist-page { min-height:100vh; background:#f4f6fa; padding-top:56px; position:relative; }
.al-header { position:relative; height:0; }
.al-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.al-title {
  position:absolute; left:0; right:0; top:-41.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}

.al-empty-img {
  position:absolute; left:146.5px; top:298.5px;
  width:97px; height:96px; object-fit:contain;
}
.al-empty-tip {
  position:absolute; left:0; right:0; top:393px;
  text-align:center; font-size:13px; color:#d8d8d8;
}
.al-add-btn {
  position:absolute; left:127px; top:411px;
  width:136px; height:40px;
  background:#000; border-radius:20px;
  text-align:center; line-height:40px;
  font-size:13px; color:#fff;
  cursor:pointer;
}
</style>
