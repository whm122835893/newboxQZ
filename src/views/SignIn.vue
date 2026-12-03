<template>
  <div class="si-page">
    <!-- 顶部导航 -->
    <div class="si-navbar">
      <div class="si-back" @click="goBack"></div>
      <div class="si-nav-title">
        <div class="si-nav-cn">每日签到</div>
        <div class="si-nav-en">CHECK-IN</div>
      </div>
    </div>

    <!-- 主体 -->
    <div class="si-body">
      <!-- 标题行 -->
      <div class="si-head">
        <div class="si-head-left">
          <div class="si-title">每日签到</div>
          <div class="si-subtitle">坚持签到，收获更多惊喜</div>
        </div>
        <div class="si-head-btns">
          <div class="si-rule-btn" @click="showRuleModal = true">规则</div>
          <div class="si-record-btn" @click="openRecord">签到记录</div>
        </div>
      </div>

      <!-- 数据卡片 -->
      <div class="si-stats">
        <div class="si-stat">
          <div class="si-stat-top"><img src="/images/sign/checkin-calendar.png" /><span>已连续签到</span></div>
          <div class="si-stat-num">{{ stat.successions }}<span>天</span></div>
        </div>
        <div class="si-stat">
          <div class="si-stat-top"><img src="/images/sign/checkin-total.png" /><span>本月累计</span></div>
          <div class="si-stat-num">{{ monthCount || '-' }}<span>天</span></div>
        </div>
        <div class="si-stat">
          <div class="si-stat-top"><img src="/images/sign/common-points-icon.png" /><span>获得积分</span></div>
          <div class="si-stat-num">{{ stat.score }}</div>
        </div>
      </div>

      <!-- 日历卡片 -->
      <div class="si-calendar">
        <div class="si-cal-head">
          <div class="si-cal-title"><img src="/images/sign/checkin-calendar-black.png" /><span>签到日历</span></div>
          <div class="si-cal-month">
            <span class="si-cal-arrow" @click="switchMonth(-1)">‹</span>
            <span class="si-cal-month-text">{{ viewYear }}年{{ viewMonth }}月</span>
            <span class="si-cal-arrow" @click="switchMonth(1)">›</span>
          </div>
        </div>
        <div class="si-weekdays">
          <span v-for="w in weekdays" :key="w">{{ w }}</span>
        </div>
        <div class="si-days">
          <div
            v-for="d in daysInMonth"
            :key="d"
            class="si-day"
            :class="{ 'si-day-today': isToday(d) }"
            :style="dayStyle(d)"
          >
            <span class="si-day-num">{{ d }}</span>
            <span class="si-day-dot" :class="{ 'si-day-checked': isSigned(d) }"></span>
          </div>
        </div>
      </div>

      <!-- 立即签到按钮 -->
      <div class="si-sign-btn" @click="onSign">{{ stat.is_signin ? '已签到' : '立即签到' }}</div>
    </div>

    <!-- uni.showModal 复刻弹窗 -->
    <div class="si-modal-mask" v-if="showRuleModal || showRecordModal" @click="closeModals">
      <div class="si-modal" @click.stop>
        <div class="si-modal-title">{{ showRecordModal ? '签到记录' : '签到规则' }}</div>
        <div class="si-modal-content">{{ modalContent }}</div>
        <div class="si-modal-btn" @click="closeModals">我知道了</div>
      </div>
    </div>

    <!-- uni.showToast(icon:none) 复刻 -->
    <div class="si-toast" v-if="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.back()
const weekdays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

// 源站日历绝对坐标：列间距48(周一列x31.5)，行间距40(首行y324)，容器偏移 x16 y281
const dayStyle = (d) => {
  const idx = firstCol.value + d - 1
  const col = idx % 7
  const row = Math.floor(idx / 7)
  return { left: (15.5 + col * 48) + 'px', top: (3 + row * 40) + 'px' }
}

const API = 'https://api.art.newbox.net.cn'
const SIGN = API + '/addons/signin/api.index'

const stat = ref({ successions: 0, score: 0, is_signin: false })
const signedDays = ref([])
const now = new Date()
const viewYear = ref(now.getFullYear())
const viewMonth = ref(now.getMonth() + 1)
const showRuleModal = ref(false)
const showRecordModal = ref(false)
const toast = ref('')
let toastTimer = null

const daysInMonth = computed(() => new Date(viewYear.value, viewMonth.value, 0).getDate())
const firstCol = computed(() => (new Date(viewYear.value, viewMonth.value - 1, 1).getDay() + 6) % 7) // 周一=0列
const monthCount = computed(() =>
  (viewYear.value === now.getFullYear() && viewMonth.value === now.getMonth() + 1) ? signedDays.value.length : 0
)
const isToday = (d) => viewYear.value === now.getFullYear() && viewMonth.value === now.getMonth() + 1 && d === now.getDate()
const isSigned = (d) => signedDays.value.includes(d)

const modalContent = computed(() => {
  if (showRecordModal.value) {
    return signedDays.value.length
      ? `${viewYear.value}年${viewMonth.value}月已签到 ${signedDays.value.length} 天：${signedDays.value.join('、')} 日`
      : '本月暂无签到记录'
  }
  return '每日签到可获得积分奖励，连续签到奖励更丰厚；签到记录按自然月统计。'
})

const showToast = (t) => {
  toast.value = t
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = '' }, 2000)
}
const closeModals = () => { showRuleModal.value = false; showRecordModal.value = false }
const openRecord = () => { showRecordModal.value = true }

// token：本地有则用；无则用构建时注入的演示账号自动登录（账号密码在 .env.local，不入库）
let token = ''
async function ensureToken () {
  if (token) return token
  try { token = localStorage.getItem('token') || '' } catch (e) {}
  const demoAccount = import.meta.env.VITE_DEMO_ACCOUNT || ''
  const demoPwd = import.meta.env.VITE_DEMO_PWD || ''
  if (!token && demoAccount && demoPwd) {
    try {
      const res = await fetch(API + '/api/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ account: demoAccount, password: demoPwd })
      })
      const json = await res.json()
      token = (json.data && json.data.userinfo && json.data.userinfo.token) || ''
      try { localStorage.setItem('token', token) } catch (e) {}
    } catch (e) {}
  }
  return token
}

const req = (url, body) => ensureToken().then(tk => fetch(SIGN + url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', token: tk },
  body: body ? JSON.stringify(body) : undefined
})).then(r => r.json())

// 复刻源站 init：签到配置(连续天数/积分/是否已签) + 当月签到记录
async function init () {
  try {
    const [idx, rec] = await Promise.all([req('/index'), req('/monthSign')])
    if (idx.code === 1 && idx.data) {
      stat.value = {
        successions: Number(idx.data.successions) || 0,
        score: Number(idx.data.score) || 0,
        is_signin: !!idx.data.is_signin
      }
    }
    if (rec.code === 1 && rec.data) {
      signedDays.value = Object.values(rec.data).map(Number).filter(n => !isNaN(n)).sort((a, b) => a - b)
    } else {
      signedDays.value = []
    }
  } catch (e) { /* 静默 */ }
}

// 复刻源站 onSign：dosign 成功 toast『签到成功』并刷新；已签 toast 接口 msg
async function onSign () {
  if (stat.value.is_signin) { showToast('今天已签到,请明天再来!'); return }
  try {
    const json = await req('/dosign')
    if (json.code === 1) {
      showToast('签到成功')
      init()
    } else {
      showToast(json.msg || '签到失败')
    }
  } catch (e) { showToast('网络异常，请重试') }
}

// 源站月历只提供当月记录，箭头切换为本地视图
const switchMonth = (dir) => {
  let m = viewMonth.value + dir
  if (m < 1) { m = 12; viewYear.value-- }
  if (m > 12) { m = 1; viewYear.value++ }
  viewMonth.value = m
  if (viewYear.value !== now.getFullYear() || viewMonth.value !== now.getMonth() + 1) signedDays.value = []
  else init()
}

init()
</script>

<style scoped>
.si-page {
  position: relative; width: 100%; min-height: 100vh;
  background-color: #f6f6f7; overflow: hidden;
}
.si-navbar { position: relative; height: 44px; }
.si-back {
  position: absolute; left: 13px; top: 15px; width: 8px; height: 14px;
  background: url('/images/common/back_btn.png') no-repeat center / 100% 100%;
  cursor: pointer;
}
.si-nav-title { position: absolute; left: 0; top: 0; width: 390px; height: 44px; text-align: center; }
.si-nav-cn { font-size: 15px; font-weight: 600; color: #373737; line-height: 20px; }
.si-nav-en { font-size: 8px; font-weight: 500; color: #b7b7b7; line-height: 10px; }
.si-body { position: relative; width: 390px; height: 592px; }
.si-head { position: absolute; left: 16px; top: 20px; width: 358px; height: 47px; }
.si-title { font-size: 21px; font-weight: 800; color: #000; line-height: 28px; }
.si-subtitle { font-size: 10px; color: #888; line-height: 13px; margin-top: 6px; }
.si-head-btns { position: absolute; right: 0; top: 18px; display: flex; gap: 7px; }
.si-rule-btn, .si-record-btn {
  height: 29px; line-height: 29px; text-align: center; border-radius: 5px;
  font-size: 9px; font-weight: 500; cursor: pointer;
}
.si-rule-btn { width: 46px; background: #fff; color: #121212; }
.si-record-btn { width: 62px; background: #000; color: #fff; }
.si-stats {
  position: absolute; left: 16px; top: 87px; width: 358px; height: 74px;
  background: #fff; border-radius: 13px;
}
.si-stat { position: absolute; top: 0; width: 119px; height: 74px; text-align: center; }
.si-stat:nth-child(1) { left: 0; }
.si-stat:nth-child(2) { left: 119px; }
.si-stat:nth-child(3) { left: 238px; }
.si-stat-top { position: absolute; top: 17.5px; left: 0; width: 119px; font-size: 10px; color: #888; }
.si-stat-top img { width: 12px; height: 12px; vertical-align: middle; margin-right: 3px; }
.si-stat-num { position: absolute; top: 37px; left: 0; width: 119px; font-size: 15px; font-weight: 700; color: #040404; }
.si-stat-num span { font-size: 10px; font-weight: 400; color: #888; }
.si-calendar {
  position: absolute; left: 16px; top: 175px; width: 358px; height: 316px;
  background: #fff; border-radius: 13px;
}
.si-cal-head { position: absolute; left: 14px; top: 16px; width: 330px; height: 16px; }
.si-cal-title { position: absolute; left: 0; top: 0; font-size: 12px; font-weight: 600; color: #020202; }
.si-cal-title img { width: 15px; height: 15px; vertical-align: middle; margin-right: 4px; }
.si-cal-month { position: absolute; right: 0; top: 3px; font-size: 8px; font-weight: 600; color: #393939; }
.si-cal-arrow { font-size: 12px; margin: 0 6px; color: #999; cursor: pointer; }
.si-weekdays {
  position: absolute; left: 27px; top: 45px; width: 336px; height: 10px;
  display: grid; grid-template-columns: repeat(7, 1fr);
}
.si-weekdays span { text-align: center; font-size: 8px; font-weight: 500; color: #ababac; }
.si-days { position: absolute; left: 0; top: 62px; width: 358px; height: 240px; }
.si-day {
  position: absolute; width: 39px; height: 34px; background: #f4f4f4; border-radius: 7px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.si-day-today { background: #1a1a1a; }
.si-day-num { font-size: 10px; color: #4a4a4a; line-height: 13px; }
.si-day-today .si-day-num { color: #fff; }
.si-day-dot { width: 6px; height: 6px; border-radius: 50%; background: #d2d2d2; margin-top: 2px; }
.si-day-checked { background: #c9a45c; }
.si-sign-btn {
  position: absolute; left: 16px; top: 506px; width: 358px; height: 45px;
  background: #1a1a1a; border-radius: 22px; text-align: center; line-height: 45px;
  font-size: 13px; font-weight: 500; color: #fff; cursor: pointer;
}

/* uni.showModal 复刻 */
.si-modal-mask { position: fixed; inset: 0; background: rgba(0,0,0,0.45); z-index: 200; display: flex; align-items: center; justify-content: center; }
.si-modal { width: 262px; background: #fff; border-radius: 12px; overflow: hidden; }
.si-modal-title { padding: 24px 20px 0; text-align: center; font-size: 16px; font-weight: 600; color: #111; }
.si-modal-content { padding: 12px 20px 24px; text-align: center; font-size: 13px; color: #555; line-height: 20px; }
.si-modal-btn { border-top: 1px solid #ebebeb; text-align: center; font-size: 15px; font-weight: 600; color: #111; line-height: 44px; cursor: pointer; }

/* uni.showToast(icon:none) 复刻 */
.si-toast {
  position: fixed; left: 50%; top: 40%; transform: translate(-50%,-50%);
  max-width: 240px; padding: 10px 18px; background: rgba(0,0,0,0.75); border-radius: 8px;
  color: #fff; font-size: 13px; z-index: 300; pointer-events: none;
}
</style>
