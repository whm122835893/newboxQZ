<template>
  <div class="bl-page">
    <div class="bl-header">
      <!-- 标题（无返回按钮，源站如此） -->
      <div class="bl-nav">
        <div class="bl-title">我的求购</div>
      </div>
      <!-- 搜索框 -->
      <div class="bl-search">
        <div class="bl-search-input">
          <span>输入藏品名称或订单号搜索</span>
        </div>
        <div class="bl-search-btn">
          <img src="/images/order/search.png" />
        </div>
      </div>
      <!-- 状态胶囊 -->
      <div class="bl-tabs">
        <div v-for="(s, i) in statusTabs" :key="s"
             class="bl-tab" :class="{ active: tabIndex === i }"
             @click="tabIndex = i">{{ s }}</div>
      </div>
    </div>

    <!-- 空状态 -->
    <div class="bl-empty">
      <img src="/images/common/common-empty.png" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const statusTabs = ['全部', '求购中', '已成交', '已取消']
const tabIndex = ref(0)
</script>

<style scoped>
.bl-page { position:relative; min-height:100vh; background:#fafafa; }
.bl-header { position:relative; height:145px; background:transparent; }

.bl-nav { position:relative; height:45px; margin-top:20px; }
.bl-title {
  position:absolute; left:163px; top:12px; width:64px;
  text-align:center; font-size:16px; font-weight:700; color:#111; line-height:22px;
}

.bl-search { position:relative; height:31px; margin-top:10px; }
.bl-search-input {
  position:absolute; left:18px; top:0; width:314px; height:31px;
  background:#fff; border-radius:8px;
  display:flex; align-items:center; padding-left:10px; box-sizing:border-box;
}
.bl-search-input span { font-size:12px; color:#b0b0b0; }
.bl-search-btn {
  position:absolute; left:335px; top:0; width:34px; height:31px;
  background:#070708; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
}
.bl-search-btn img { width:18px; height:17px; }

.bl-tabs { position:relative; height:27px; margin:12px 18px 0; display:flex; gap:8px; }
.bl-tab {
  height:27px; padding:0 12px; border-radius:13px;
  background:#f2f2f2; color:#9b9b9b; font-size:9px; font-weight:500;
  display:flex; align-items:center; justify-content:center; cursor:pointer;
}
.bl-tab.active { background:#070708; color:#fff; font-weight:700; }

.bl-empty { position:relative; height:312px; }
.bl-empty img {
  position:absolute; left:147px; top:108px; width:97px; height:96px;
}
</style>
