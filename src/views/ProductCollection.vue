<template>
  <div class="pc-page">
    <!-- 顶部深色区：光束背景 product-bg -->
    <div class="pc-header">
      <div class="pc-back" @click="goBack"></div>
      <div class="pc-title">Nboxer</div>
      <img class="pc-fav" src="/images/myCollection/collection-unfavorited.png" />
      <div class="pc-sway">
        <div class="pc-frame">
          <img class="pc-hero-img" src="/images/myCollection/product-cover.jpg" />
        </div>
      </div>
    </div>

    <!-- 信息面板：collection-info-bg 斜切形状 -->
    <div class="pc-info-panel">
      <img class="pc-thumb" src="/images/myCollection/product-cover.jpg" />
      <div class="pc-name">Nboxer</div>
      <div class="pc-price">
        <span class="pc-yen">¥</span><span class="pc-num">19.90</span><span class="pc-unit">/份</span>
      </div>
      <div class="pc-tags">
        <span class="pc-tag1">数字艺术</span>
        <span class="pc-tag2">发行 100000份</span>
      </div>
      <div class="pc-tabs">
        <div class="pc-tab pc-tab-active">作品介绍</div>
        <div class="pc-tab">相关公告</div>
      </div>
    </div>

    <!-- 白色内容区：底部黑色打底 + 白色圆角面板 -->
    <div class="pc-content-wrap">
      <div class="pc-content">
        <div class="pc-brand">
          <img src="/images/myCollection/detail-logo.png" />
          <span>NewBox</span>
        </div>
        <div class="pc-card pc-card-1">
          <div class="pc-card-title"><i>·</i> 藏品介绍</div>
        </div>
        <div class="pc-card pc-card-2">
          <div class="pc-card-title"><i>·</i> 购买须知</div>
          <div class="pc-notice">数字藏品为虚拟数字商品，而非实物，仅限实名认证为年满18周岁，并小于60周岁的中国大陆用户购买。数字藏品的版权由发行方或原创者拥有，除另行取得版权拥有者书面同意外，用户不得将数字藏品用于任何商业用途。本商品一经售出，不支持退换请勿对数字藏品进行炒作、场外交易、欺诈，或以任何其他非法方式进行使用。</div>
        </div>
      </div>
    </div>

    <!-- 底部固定栏 -->
    <div class="pc-bar">
      <div class="pc-bar-left">
        <div class="pc-bar-price"><span>¥</span>19.90</div>
        <div class="pc-bar-sub">前往市场 ›</div>
      </div>
      <div class="pc-bar-btn">已售罄，去市场看看</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
</script>

<style scoped>
.pc-page { position:relative; min-height:100vh; background:#fff; padding-bottom:70px; overflow:hidden; }

.pc-header {
  position:relative; width:390px; height:424px;
  background:#030303 url('/images/myCollection/product-bg.png') 50% 0/100% 100% no-repeat;
}
.pc-back {
  position:absolute; left:13px; top:15px; width:8px; height:14px;
  background:url('/images/myCollection/back_white.png') no-repeat center/contain;
  cursor:pointer;
}
.pc-title {
  position:absolute; left:0; right:0; top:11px; text-align:center;
  font-size:16px; font-weight:700; line-height:22px; color:#fff;
}
.pc-fav { position:absolute; right:16px; top:10px; width:20px; height:20px; }
.pc-sway {
  position:absolute; left:90px; top:134px; width:210px; height:210px;
  perspective:624px; perspective-origin:105px 105px;
  transform-style:preserve-3d;
  animation:pc-sway 5.6s ease-in-out infinite;
}
@keyframes pc-sway {
  0%, 100% { transform:rotateX(12deg) rotateY(-30deg); }
  50% { transform:rotateX(12deg) rotateY(30deg); }
}
.pc-frame {
  position:relative; width:210px; height:210px;
  border-radius:29px;
  background:url('/images/myCollection/detail-frame-bg.png') center/100% 100% no-repeat;
}
.pc-hero-img {
  position:absolute; left:4px; top:4px; width:202px; height:202px;
  object-fit:fill; border-radius:24px;
}

.pc-info-panel {
  position:relative; width:390px; height:155px; margin-top:-57px;
  background:url('/images/myCollection/info-panel-bg.png') 0 0/100% 616px no-repeat;
}
.pc-thumb {
  position:absolute; left:21px; top:18px; width:89px; height:89px;
  border-radius:14px; object-fit:cover;
}
.pc-name {
  position:absolute; left:126px; top:59px;
  font-size:16px; font-weight:400; line-height:22px; color:#fff;
}
.pc-price { position:absolute; right:20px; top:57px; height:27px; display:flex; align-items:flex-start; color:#fcc337; }
.pc-yen { font-size:12px; line-height:16px; }
.pc-num { font-size:20px; font-weight:800; line-height:20px; margin-left:2px; }
.pc-unit { font-size:9px; color:#b5b5b5; margin-left:3px; line-height:27px; }
.pc-tags { position:absolute; left:126px; top:91px; display:flex; gap:3px; }
.pc-tag1, .pc-tag2 {
  font-size:10px; line-height:16px; padding:0 6px; border-radius:4px;
  background:rgba(255,255,255,0.18);
}
.pc-tag1 { color:#d5d5d5; }
.pc-tag2 { color:#b5b5b5; }
.pc-tabs {
  position:absolute; left:21px; top:118px; display:flex; gap:55px;
}
.pc-tab { font-size:13px; line-height:18px; color:#8a8a8a; position:relative; }
.pc-tab-active { color:#fff; }
.pc-tab-active::after {
  content:''; position:absolute; left:0; top:22px;
  width:22px; height:2px; background:#fcc337;
}

.pc-content-wrap { position:relative; background:#000; }
.pc-content { position:relative; background:#fff; border-radius:20px 20px 0 0; padding-top:16px; padding-bottom:20px; }
.pc-brand {
  position:relative; margin:0 16px; height:73px; background:#f9f9f9; border-radius:10px;
  display:flex; align-items:center; padding-left:58px; box-sizing:border-box;
}
.pc-brand img { position:absolute; left:12px; width:49px; height:49px; border-radius:8px; }
.pc-brand span { font-size:14px; color:#000; }
.pc-card { margin:10px 16px 0; background:#f9f9f9; border-radius:10px; padding:12px 16px; box-sizing:border-box; }
.pc-card-1 { height:37px; }
.pc-card-2 { padding-bottom:16px; }
.pc-card-title { font-size:11px; font-weight:600; color:#000; }
.pc-card-title i { color:#fcc337; font-style:normal; font-size:14px; }
.pc-notice { margin-top:9px; font-size:10px; line-height:1.7; color:#9a9a9a; }

.pc-bar {
  position:fixed; left:0; right:0; bottom:0; height:70px;
  background:#fff; z-index:20; display:flex; align-items:flex-start;
  padding:12px 16px; box-sizing:border-box; gap:12px;
}
.pc-bar-left { flex-shrink:0; }
.pc-bar-price { font-size:20px; font-weight:800; line-height:27px; color:#111; }
.pc-bar-price span { font-size:11px; font-weight:400; }
.pc-bar-sub { font-size:11px; color:#8c8c8c; line-height:14px; }
.pc-bar-btn {
  flex:1; height:45px; margin-top:1px;
  background:#f0f0f0; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
  font-size:15px; color:#b0b0b0;
}
</style>
