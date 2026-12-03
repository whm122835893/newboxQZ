<template>
  <div class="cd-page">
    <!-- 顶部深色区：光束背景 product-bg -->
    <div class="cd-header">
      <div class="cd-back" @click="goBack"></div>
      <div class="cd-title">藏品名称</div>
      <div class="cd-frame"></div>
    </div>

    <!-- 信息面板：collection-info-bg 斜切形状 -->
    <div class="cd-info-panel">
      <div class="cd-thumb"></div>
      <div class="cd-price"><span class="cd-yen">¥</span><span class="cd-num">0.00</span></div>
      <div class="cd-tags">
        <span class="cd-tag1">数字艺术</span>
        <span class="cd-tag2">发行 0份</span>
      </div>
      <div class="cd-chain">
        <div class="cd-chain-row"><span class="cd-clabel">藏品编号</span><span class="cd-cvalue">#--</span></div>
        <div class="cd-chain-row"><span class="cd-clabel">合约地址</span><span class="cd-cvalue cd-ccopy">--<img src="/images/myCollection/icon-copy.png" /></span></div>
        <div class="cd-chain-row"><span class="cd-clabel">链上标识</span><span class="cd-cvalue">--</span></div>
      </div>
    </div>

    <!-- 白色内容区 -->
    <div class="cd-content">
      <div class="cd-brand">
        <img src="/images/myCollection/detail-logo.png" />
        <span>NewBox</span>
      </div>
      <div class="cd-card cd-card-1">
        <div class="cd-card-title"><i>·</i> 藏品介绍</div>
      </div>
      <div class="cd-card cd-card-2">
        <div class="cd-card-title"><i>·</i> 购买须知</div>
        <div class="cd-notice">数字藏品为虚拟数字商品，而非实物，仅限实名认证为年满18周岁，并小于60周岁的中国大陆用户购买。数字藏品的版权由发行方或原创者拥有，除另行取得版权拥有者书面同意外，用户不得将数字藏品用于任何商业用途。本商品一经售出，不支持退换请勿对数字藏品进行炒作、场外交易、欺诈，或以任何其他非法方式进行使用。</div>
      </div>
    </div>

    <!-- 底部固定栏 -->
    <div class="cd-bar"><div class="cd-bar-btn">上链中</div></div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.cd-page { position:relative; min-height:100vh; background:#f5f5f5; padding-bottom:61px; overflow:hidden; }

.cd-header {
  position:relative; width:390px; height:424px;
  background:#030303 url('/images/myCollection/product-bg.png') 50% 0/100% 100% no-repeat;
}
.cd-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/myCollection/back_white.png') no-repeat center/contain;
}
.cd-title {
  position:absolute; left:0; right:0; top:11px; text-align:center;
  font-size:16px; font-weight:700; line-height:22px; color:#fff;
}
.cd-frame {
  position:absolute; left:95px; top:129px; width:202px; height:218px;
  background:url('/images/myCollection/detail-frame-bg.png') center/100% 100% no-repeat;
  transform:matrix3d(0.976953, -0.0443798, 0.20879, 0, 0, 0.978148, 0.207912, 0, -0.213455, -0.20312, 0.955604, 0, 0, 0, 0, 1);
}

.cd-info-panel {
  position:relative; width:390px; height:253px; margin-top:-57px;
  background:url('/images/myCollection/info-panel-bg.png') 0 0/100% 616px no-repeat;
}
.cd-thumb {
  position:absolute; left:21px; top:18px; width:89px; height:89px;
  background:#1f1f1f; border-radius:14px;
}
.cd-price { position:absolute; right:21px; top:58px; height:20px; display:flex; align-items:center; color:#fcc337; }
.cd-yen { font-size:12px; }
.cd-num { font-size:20px; font-weight:800; line-height:20px; }
.cd-tags { position:absolute; left:132px; top:92px; display:flex; gap:16px; }
.cd-tag1, .cd-tag2 { font-size:10px; color:#d5d5d5; }
.cd-tag2 { color:#b5b5b5; }
.cd-chain {
  position:absolute; left:16px; right:16px; top:131px; height:102px;
  padding:0 16px; box-sizing:border-box;
  background:#1a1a1a; border-radius:12px;
  display:flex; flex-direction:column; justify-content:center;
}
.cd-chain-row { height:34px; display:flex; align-items:center; justify-content:space-between; font-size:10px; }
.cd-clabel { color:#a7a7a7; }
.cd-cvalue { color:#fff; display:flex; align-items:center; gap:5px; }
.cd-ccopy img { width:12px; height:12px; }

.cd-content { position:relative; background:#f5f5f5; margin-top:19px; padding-bottom:20px; }
.cd-brand {
  position:relative; margin:0 16px; height:66px; background:#fff; border-radius:12px;
  display:flex; align-items:center; justify-content:center;
}
.cd-brand img { position:absolute; left:12px; width:49px; height:49px; object-fit:contain; }
.cd-brand span { font-size:14px; color:#000; }
.cd-card { margin:10px 16px 0; background:#fff; border-radius:12px; padding:16px; box-sizing:border-box; }
.cd-card-title { font-size:11px; font-weight:600; color:#000; }
.cd-card-title i { color:#fcc337; font-style:normal; font-size:14px; }
.cd-card-2 { padding-bottom:24px; }
.cd-notice { margin-top:10px; font-size:10px; line-height:1.7; color:#9a9a9a; }

.cd-bar { position:fixed; left:0; right:0; bottom:0; height:61px; background:#fff; z-index:20; }
.cd-bar-btn {
  position:absolute; left:12px; right:12px; top:8px; height:45px;
  background:#f2f3f5; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
  font-size:15px; color:#111;
}
</style>
