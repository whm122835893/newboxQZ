<template>
  <div class="cs-page">
    <!-- 导航栏 -->
    <div class="cs-navbar">
      <div class="cs-back" @click="goBack"></div>
      <div class="cs-title">我的收藏</div>
    </div>

    <!-- 搜索框 -->
    <div class="cs-searchbar">
      <div class="cs-searchbox">
        <input
          class="cs-input"
          type="text"
          v-model="keyword"
          placeholder="输入藏品名称关键词搜索"
        />
        <div class="cs-search-icon"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const keyword = ref('')
</script>

<style scoped>
.cs-page { position:relative; min-height:100vh; background:#f8f8f9; }

.cs-navbar { position:relative; height:44px; }
.cs-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/myCollection/back_btn.png') no-repeat center/contain;
}
.cs-title {
  position:absolute; left:0; right:0; top:10px;
  text-align:center; font-size:17px; font-weight:600; line-height:25px; color:#000;
}

.cs-searchbar { position:relative; }
.cs-searchbox {
  position:absolute; left:19px; top:0;
  width:352px; height:37px;
  background:#eeeded; border-radius:18px;
  display:flex; align-items:center; box-sizing:border-box;
}
.cs-input {
  position:absolute; left:14px; top:0;
  width:300px; height:37px;
  border:none; outline:none; background:transparent;
  font-family:inherit; font-size:14px; color:#303133;
}
.cs-input::placeholder { color:#b0b0b0; }
/* 源站该图标 background-image:none，按不臆造原则留空 */
.cs-search-icon {
  position:absolute; right:14px; top:10px;
  width:18px; height:18px;
}
</style>
