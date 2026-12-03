<template>
  <div class="ns-page">
    <div class="ns-search-row">
      <div class="ns-search-box">
        <span class="ns-search-icon">&#xe62a;</span>
        <input class="ns-input" type="search" placeholder="请输入搜索内容" />
      </div>
      <div class="ns-search-btn">搜索</div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.ns-page { position: relative; width: 100%; min-height: 100vh; background: #f8f8f9; }

.ns-search-row { position: relative; width: 100%; height: 44px; }
.ns-search-box { position: absolute; left: 43px; top: 45.5px; width: 322px; height: 34px; background: #eeeded; border-radius: 100px; display: flex; align-items: center; padding: 0 10px; }
.ns-search-icon { font-family: 'iconfont'; font-size: 22px; color: #909399; line-height: 1; flex-shrink: 0; }
.ns-input { position: absolute; left: 38px; top: 0; width: 268px; height: 32px; border: none; outline: none; background: transparent; font-size: 14px; color: #000; }
.ns-input::placeholder { color: #909399; }
.ns-search-btn { position: absolute; left: 365px; top: 52.5px; width: 28px; height: 20px; font-size: 14px; color: #303132; line-height: 20px; white-space: nowrap; }
</style>
