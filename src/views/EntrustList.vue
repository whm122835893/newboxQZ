<template>
  <div class="el-page">
    <div class="el-header">
      <!-- 标题栏（有返回按钮） -->
      <div class="el-nav">
        <div class="el-back" @click="goBack"></div>
        <div class="el-title">我的委托</div>
      </div>
      <!-- 搜索框 -->
      <div class="el-search">
        <div class="el-search-input">
          <span>输入藏品名称或订单号搜索</span>
        </div>
        <div class="el-search-btn">
          <img src="/images/order/search.png" />
        </div>
      </div>
      <!-- 状态胶囊 -->
      <div class="el-tabs">
        <div v-for="(s, i) in statusTabs" :key="s"
             class="el-tab" :class="{ active: tabIndex === i }"
             @click="tabIndex = i">{{ s }}</div>
      </div>
    </div>

    <!-- 空状态 -->
    <div class="el-empty">
      <img src="/images/common/common-empty.png" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const statusTabs = ['全部', '委托中', '已成交', '已取消']
const tabIndex = ref(0)
</script>

<style scoped>
.el-page { position:relative; min-height:100vh; background:#fafafa; }
.el-header { position:relative; height:145px; background:transparent; }

.el-nav { position:relative; height:45px; margin-top:0; }
.el-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.el-title {
  position:absolute; left:91px; top:11px; width:208px;
  text-align:center; font-size:16px; font-weight:700; color:#111; line-height:22px;
}

.el-search { position:relative; height:31px; margin-top:3px; }
.el-search-input {
  position:absolute; left:18px; top:0; width:314px; height:31px;
  background:#fff; border-radius:8px;
  display:flex; align-items:center; padding-left:10px; box-sizing:border-box;
}
.el-search-input span { font-size:12px; color:#b0b0b0; }
.el-search-btn {
  position:absolute; left:335px; top:0; width:34px; height:31px;
  background:#070708; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
}
.el-search-btn img { width:18px; height:17px; }

.el-tabs { position:relative; height:27px; margin:12px 18px 0; display:flex; gap:8px; }
.el-tab {
  height:27px; padding:0 12px; border-radius:13px;
  background:#f2f2f2; color:#9b9b9b; font-size:9px; font-weight:500;
  display:flex; align-items:center; justify-content:center; cursor:pointer;
}
.el-tab.active { background:#070708; color:#fff; font-weight:700; }

.el-empty { position:relative; height:312px; }
.el-empty img {
  position:absolute; left:147px; top:108px; width:97px; height:96px;
}
</style>
