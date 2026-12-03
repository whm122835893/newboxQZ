<template>
  <div class="about-page">
    <!-- 头部 -->
    <div class="a-header">
      <div class="a-back" @click="goBack"></div>
      <div class="a-title">关于我们</div>
    </div>

    <!-- logo -->
    <img class="a-logo" src="/images/setting/logo.png" alt="" />

    <!-- 去评分 -->
    <div class="a-rate" @click="goRate">
      <span>去评分</span>
      <i class="a-rate-arrow"></i>
    </div>

    <!-- 正文 -->
    <div class="a-lead">关于我们：</div>
    <div class="a-big-title">关于我们</div>

    <div v-for="(p, i) in paragraphs" :key="i"
         class="a-para" :class="{ 'a-para-bold': p.bold }"
         :style="{ top: p.y + 'px' }">{{ p.text }}</div>

    <!-- 底部协议 -->
    <div class="a-protocol">
      <span>《用户服务协议》</span><span>《隐私政策》</span>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const goRate = () => {}

// 全部段落：y 为源站 DOM 实测顶部坐标（390 基准），bold 为小标题
const paragraphs = [
  { y: 476, bold: true, text: '企业介绍' },
  { y: 493, bold: false, text: 'NewBox新链盒(海南逸沐科技有限公司)是国内领先的数字藏品生态平台。' },
  { y: 527, bold: false, text: '全价值链服务提供者' },
  { y: 561, bold: false, text: '与文旅、非遗、体育等多领域800+头部IP建立合作，完成传统IP从被挖掘、二次创作、藏品发行到价值发现的全过程。' },
  { y: 612, bold: false, text: '赋能产业发展先行者' },
  { y: 646, bold: false, text: '积极探索数字藏品与实体产业深度融合的新模式，与各领域共建新消费生态，为整个实体产业发展赋能。' },
  { y: 697, bold: false, text: '行业安全标准引领者' },
  { y: 731, bold: false, text: '构建全方位安全技术体系、完善的风险管控体系和以安全为基础的合规生态体系，为整个行业的安全发展保驾护航。' },
  { y: 782, bold: true, text: '业务领域' },
  { y: 816, bold: false, text: '依靠创新的业务模式实现了数字藏品从发行、购买、收藏到使用的完整闭环，赋能数字藏品多元化应用场景。通过联动线下权益，进一步完善数字藏品的价值体系构建，为用户带来具有艺术性、文化性、使用性的数字生活体验。' },
  { y: 901, bold: false, text: '传统IP的数字藏品化' },
  { y: 935, bold: false, text: '传统IP具有极大的文化价值和收藏价值，深受平台用户喜爱。NewBox助力国内非遗、文旅、体育、艺术等高价值IP数字藏品化，并协助相关机构、艺术家等构建传统 IP数字藏品化的供应链体系。' },
  { y: 1003, bold: false, text: '数字IP运营及管理服务' },
  { y: 1037, bold: false, text: '在IP数字藏品化的基础上， NewBox通过自营及跨界等多种合作模式，为数字IP提供运营及管理服务，包括新营销、IP授权管理、价值挖掘、应用场景拓展等多种赋能，全力打造面向Web3.0时代的内容基础设施。' },
  { y: 1105, bold: false, text: '打造元宇宙全场景生态体系' },
  { y: 1139, bold: false, text: '不断挖掘与提高IP价值，促进数字技术与各产业的深度融合，同全球用户共同打造元宇宙全场景生态体系，实现数字经济规模化发展。' },
  { y: 1190, bold: false, text: '让"国潮"走向世界' },
  { y: 1224, bold: false, text: 'NewBox是年轻人喜爱的数字藏品平台，数字藏品成为年轻一代释放文化自信"的重要通道。通过将"国潮"与科技结合，让"国潮在"文化+数字技术+高质量平台"的支持下，更好地走向全世界。' },
]
</script>

<style scoped>
.about-page { min-height:100vh; background:#f4f6fa; padding-top:56px; position:relative; }
.a-header { position:relative; height:0; }
.a-back {
  position:absolute; left:13px; top:-41px; width:8px; height:14px;
  background:url('/images/login/back_btn.png') no-repeat center/contain;
  cursor:pointer;
}
.a-title {
  position:absolute; left:0; right:0; top:-41.5px;
  text-align:center; font-size:17px; font-weight:700; line-height:19px; color:#000;
}

.a-logo {
  position:absolute; left:112px; top:93px;
  width:166px; height:166px; object-fit:contain;
}

.a-rate {
  position:absolute; left:29px; right:29px; top:351px;
  height:32px; display:flex; align-items:center;
  font-size:15px; color:#555;
  cursor:pointer;
}
.a-rate-arrow {
  position:absolute; right:0; top:50%; transform:translateY(-50%);
  width:14px; height:14px;
  background:url('/images/setting/arrow-right.png') no-repeat center/contain;
}

.a-lead {
  position:absolute; left:29px; top:413px;
  font-size:15px; font-weight:500; line-height:21px; color:#000;
}
.a-big-title {
  position:absolute; left:0; right:0; top:451px;
  text-align:center; font-size:18px; font-weight:700; line-height:20px; color:#000;
}
.a-para {
  position:absolute; left:29px; right:29px;
  font-size:10px; font-weight:400; line-height:17px; color:#000;
}
.a-para-bold { font-weight:700; }

.a-protocol {
  position:absolute; left:0; right:0; top:1375px;
  text-align:center; font-size:15px; color:#999;
}
.a-protocol span { margin:0 6px; }
</style>
