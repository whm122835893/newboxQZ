<template>
  <div class="nd-page">
    <!-- 顶部导航 -->
    <div class="nd-navbar">
      <div class="nd-back" @click="goBack"><img src="/images/notice/back_btn.png" /></div>
      <div class="nd-title">官方公告</div>
    </div>

    <div class="nd-body">
      <!-- 面包屑：公告 > -->
      <div class="nd-crumb">
        <span class="nd-crumb-txt">公告</span>
        <img class="nd-crumb-arrow" src="/images/notice/notice_right.png" />
      </div>

      <!-- 标题 -->
      <div class="nd-heading">{{ title }}</div>

      <!-- 正文富文本（接口返回原文） -->
      <div class="nd-content" v-html="content"></div>

      <!-- 风险提示区 -->
      <div class="nd-risk">
        <div class="nd-risk-h1">【NewBox风险提示】:</div>
        <div class="nd-risk-p1">NewBox发售的数字藏品仅具备收藏欣赏价值，官方对藏品价格不构成任何指导意义，请谨慎购买，严防炒作。</div>
        <div class="nd-risk-h2">【NewBox郑重提醒广大用户】:</div>
        <div class="nd-risk-p2">平台对于使用第三方工具锁单、抢单;以平台的名义进行承诺收益、承诺回购、非法集资、非法吸收公共存款;为了非法目的进行拉人头、要求缴纳入门费、团队计酬返利等涉嫌传销的行为或故意从事旨在对平台、平台用户或服务的履行造成不利影响的等行为秉持零容忍态度，一经发现将采取封号、冻结等措施。请大家规范抢购，不要轻信此类第三方工具或任何非官方的抢购信息，避免造成个人财产损失!</div>
        <div class="nd-risk-p3">根据国家反洗钱、反诈骗等法律法规规定，特提醒广大用户严格遵守国家法律法规，禁止在NewBox平台进行洗钱、诈骗、赌博、开设赌场、非法集资、非法融资、传销等违法行为，否则一经平台查实，将对您的NewBox账号作出封禁、冻结等处理，并移交国家司法机关追究其法律责任。</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
const router = useRouter()
const route = useRoute()
const goBack = () => router.back()

const title = ref('')
const content = ref('')

// 源站接口：POST /api/index/afficheDetail/ids/{id}
async function loadDetail () {
  const id = route.query.id || 1730
  try {
    const res = await fetch(`https://api.art.newbox.net.cn/api/index/afficheDetail/ids/${id}`, { method: 'POST' })
    const json = await res.json()
    const d = json.data || {}
    title.value = d.title || ''
    content.value = d.content || ''
  } catch (e) { /* 静默 */ }
}
loadDetail()
</script>

<style scoped>
.nd-page { position: relative; width: 100%; min-height: 100vh; background: #fff; }

/* 顶部导航 */
.nd-navbar { position: relative; width: 100%; height: 44px; background: #fff; }
.nd-back { position: absolute; left: 13px; top: 15px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: flex-start; z-index: 2; }
.nd-back img { width: 8px; height: 14px; }
.nd-title { position: absolute; left: 50%; transform: translateX(-50%); top: 9.5px; width: 208px; text-align: center; font-size: 17px; font-weight: 700; color: #000; line-height: 25px; white-space: nowrap; }

/* 内容区 */
.nd-body { position: relative; width: 100%; padding: 0 16px; }

/* 面包屑 */
.nd-crumb { display: flex; align-items: center; margin-top: 16px; height: 17px; }
.nd-crumb-txt { font-size: 12px; color: #333; line-height: 17px; }
.nd-crumb-arrow { width: 5px; height: 9.4px; margin: 0 4px; }

/* 标题 */
.nd-heading { margin-top: 18px; font-size: 18px; font-weight: 400; color: #161616; line-height: 24px; font-family: 'MiSans', sans-serif; }

/* 正文富文本 */
.nd-content { margin-top: 20px; font-size: 14px; font-weight: 400; letter-spacing: 2px; color: #333; line-height: 27px; font-family: 'MiSans', sans-serif; }
.nd-content :deep(img) { width: 100%; max-width: 358px; height: auto; vertical-align: middle; }
.nd-content :deep(p) { margin: 0; }
.nd-content :deep(strong) { font-weight: 700; }

/* 风险提示区 */
.nd-risk { margin-top: 33px; }
.nd-risk-h1 { font-size: 16px; color: #333; line-height: 22px; }
.nd-risk-p1 { margin-top: 12px; font-size: 14px; color: #373737; line-height: 23px; }
.nd-risk-h2 { margin-top: 51px; font-size: 16px; color: #4a4a4a; line-height: 22px; }
.nd-risk-p2 { margin-top: 12px; font-size: 14px; color: #4a4a4a; line-height: 23px; }
.nd-risk-p3 { margin-top: 12px; font-size: 14px; color: #4a4a4a; line-height: 23px; }
</style>
