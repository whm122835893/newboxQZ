<template>
  <div class="dep-page">
    <!-- 头部 -->
    <div class="dep-header">
      <div class="dep-back" @click="goBack"></div>
      <div class="dep-title">存证查询</div>
    </div>

    <!-- 浅灰蓝底 -->
    <div class="dep-bg"></div>

    <!-- 白色内容区 -->
    <div class="dep-content">
      <div class="dep-label">请输入区块链信息</div>
      <div class="dep-box">
        <textarea class="dep-textarea" v-model="keyword" placeholder="可输入合约地址"></textarea>
      </div>

      <div class="dep-label dep-label-result">查询结果</div>
      <div class="dep-box dep-box-result">
        <div class="dep-result" :class="{ 'dep-result-empty': !result }">{{ result || '这里显示查询结果' }}</div>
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
const result = ref('')
</script>

<style scoped>
.dep-page { min-height:100vh; background:#f4f6fa; position:relative; padding-top:56px; }
.dep-header { position:relative; height:0; }
.dep-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.dep-title {
  position:absolute; left:70px; right:70px; top:-49px;
  height:30px; line-height:30px; text-align:center;
  font-size:16px; font-weight:700; color:#000;
}
.dep-bg { position:absolute; left:0; top:56px; right:0; bottom:0; background:#f4f6fa; }
.dep-content {
  position:absolute; left:12px; top:56px;
  width:366px; min-height:calc(100vh - 56px);
  background:#fff; box-sizing:border-box; padding:12px;
}

.dep-label {
  position:absolute; left:12px; top:16px;
  font-size:15px; font-weight:400; line-height:16px; color:#4a4a4a;
}
.dep-label-result { top:147px; }

.dep-box {
  position:absolute; left:12px; top:43px;
  width:342px; height:90px;
  background:#fff; border:1px solid #dadbde; border-radius:4px;
  box-sizing:border-box;
}
.dep-box-result { top:174px; }
.dep-textarea {
  position:absolute; left:10px; top:10px;
  width:322px; height:70px;
  border:none; outline:none; resize:none;
  font-size:15px; line-height:21px; color:#606266;
  background:transparent;
}
.dep-textarea::placeholder { color:#c0c4cc; }
.dep-result {
  position:absolute; left:10px; top:10px;
  width:322px; height:70px;
  font-size:15px; line-height:21px; color:#606266;
  word-break:break-all;
}
.dep-result-empty { color:#c0c4cc; }
</style>
