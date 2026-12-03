<template>
  <div class="notice-page">
    <PullRefresh mode="lottie" @refresh="onRefresh">
    <!-- 顶部 -->
    <header class="n-header">
      <div class="n-brand">
        <div class="n-brand-name">NewBox</div>
        <div class="n-brand-slogan">准备好探索数字艺术的魅力了吗？</div>
      </div>
      <div class="n-search">
        <div class="n-search-box"><span class="n-search-icon"></span><span class="n-search-ph">输入关键词搜索</span></div>
        <div class="n-search-btn"></div>
      </div>
    </header>

    <div class="notice-body">
      <!-- 左侧分类 -->
      <aside class="cat-col">
        <div class="cat-item cat-all" :class="{active: category===0}" @click="changeCategory(0)">ALL</div>
        <div class="cat-item" v-for="c in cats" :key="c.id" :class="{active: category===c.id}" @click="changeCategory(c.id)">
          {{c.name.slice(0,2)}}<br>{{c.name.slice(2)}}
        </div>
      </aside>

      <!-- 右侧列表 -->
      <div class="notice-list">
        <div class="notice-card" v-for="item in notices" :key="item.id" @click="goDetail(item)">
          <div class="nc-text">
            <div class="nc-title">{{item.title}}</div>
            <div class="nc-meta">
              <span class="nc-type">{{item.affiche_type}}</span>
              <span class="nc-date">{{item._date}}</span>
            </div>
          </div>
          <div class="nc-cover" :style="{backgroundImage:'url('+item._img+')'}">
            <span class="nc-cover-label">{{item.affiche_type}}</span>
          </div>
        </div>
        <div class="nc-empty" v-if="!loading && notices.length===0">暂无公告</div>
      </div>
    </div>

    <!-- 底部导航 -->
    <nav class="tabbar">
      <div class="tab-item" @click="goTab('/pages/index/index')">首页</div>
      <div class="tab-item" @click="goTab('/pages/market/market')">市场</div>
      <div class="tab-item" @click="goTab('/pages/compound/task')">活动</div>
      <div class="tab-item active" @click="goTab('/pages/notice/notice')">NewBox</div>
      <div class="tab-item" @click="goTab('/pages/my/my')">我的</div>
    </nav>
    </PullRefresh>
  </div>
</template>

<script setup>
import PullRefresh from '../components/PullRefresh.vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const goTab = (p) => router.push(p)
const goDetail = (item) => router.push({ path: '/pages/notice/noticeDetails', query: { id: item.id } })

const API = 'https://api.art.newbox.net.cn/api'
const FALLBACK_IMG = { '上新公告':'/images/notice/type-shangxin.png', '活动公告':'/images/notice/type-huodong.png', '合成公告':'/images/notice/type-hecheng.png', '寄售公告':'/images/notice/type-jishou.png', '空投公告':'/images/notice/type-kongtou.png', '平台公告':'/images/notice/type-pingtai.png', '运营公告':'/images/notice/type-yunying.png' }

// 复刻源站：ALL=0，其余分类来自 affichetypelist；列表 POST {page, category, list_rows}
const cats = ref([])
const category = ref(0)
const notices = ref([])
const loading = ref(false)

const fmtDate = (ts) => {
  const d = new Date(ts * 1000)
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}/${p(d.getMonth()+1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}
const imgUrl = (item) => {
  if (item.image) return item.image.startsWith('http') ? item.image : 'https://api.art.newbox.net.cn' + item.image
  return FALLBACK_IMG[item.affiche_type] || FALLBACK_IMG['平台公告']
}

async function fetchList () {
  if (loading.value) return
  loading.value = true
  try {
    const res = await fetch(`${API}/index/afficheList`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page: 1, category: category.value, list_rows: 25 })
    })
    const json = await res.json()
    const list = (json.data && json.data.data) || []
    notices.value = list.map(x => ({ ...x, _date: fmtDate(x.createtime), _img: imgUrl(x) }))
  } catch (e) { /* 静默 */ }
  loading.value = false
}

async function initCats () {
  try {
    const res = await fetch(`${API}/index/affichetypelist`)
    const json = await res.json()
    cats.value = (json.data || []).filter(c => c.name !== '全部')
  } catch (e) { /* 静默 */ }
}

function changeCategory (id) {
  if (category.value === id) return
  category.value = id
  notices.value = []
  fetchList()
}

const onRefresh = (done) => { fetchList().then(done) }

initCats()
fetchList()
</script>

<style scoped>
.notice-page { padding: 0 13px 100px; min-height:100vh; background:#fff; }
.n-header { display:flex; align-items:flex-start; justify-content:space-between; padding-top:30px; height:60px; }
.n-brand-name { font-size:15px; font-weight:800; color:#5a5a5a; line-height:20px; }
.n-brand-slogan { font-size:7px; color:#b9b9b9; }
.n-search { display:flex; gap:7px; margin-top:2px; }
.n-search-box { width:152px; height:31px; background:#f5f5f5; border-radius:6px; display:flex; align-items:center; padding-left:30px; position:relative; }
.n-search-icon { position:absolute; left:11px; width:13px; height:13px; background:url('/images/home/common-search.png') no-repeat center/contain; }
.n-search-ph { font-size:13px; color:#b0b0b0; }
.n-search-btn { width:34px; height:31px; background:#070708; border-radius:8px; position:relative; }
.n-search-btn::after { content:''; position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:17px; height:17px; background:url('/images/home/common-search.png') no-repeat center/contain; }

.notice-body { display:flex; gap:8px; margin-top:16px; }
.cat-col { width:38px; flex-shrink:0; display:flex; flex-direction:column; gap:5px; }
.cat-item { width:38px; height:52px; border-radius:9px; background:#f4f4f4; display:flex; flex-direction:column; align-items:center; justify-content:center; font-size:10px; line-height:14px; color:#adadad; text-align:center; cursor:pointer; }
.cat-item.active { color:#fff; background:linear-gradient(49deg,#161616,#362c1f,#222); }
.cat-all { height:20px; font-size:8px; }
.cat-all.active { font-size:8px; font-weight:800; }

.notice-list { flex:1; min-width:0; }
.notice-card { display:flex; gap:8px; height:86px; background:#fff; border-radius:10px; box-shadow:0 1px 8px rgba(0,0,0,0.05); padding:12px 8px 12px 15px; margin-bottom:10px; cursor:pointer; }
.nc-text { flex:1; min-width:0; display:flex; flex-direction:column; }
.nc-title { font-size:12px; color:#1a1a1a; line-height:18px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
.nc-meta { display:flex; align-items:center; gap:6px; margin-top:auto; }
.nc-type { font-size:8px; color:#fff; background:#000; padding:2px 6px; border-radius:8px; white-space:nowrap; }
.nc-date { font-size:8px; color:#aaa; white-space:nowrap; }
.nc-cover { width:96px; height:62px; border-radius:6px; background-size:cover; background-position:center; flex-shrink:0; position:relative; margin-top:2px; background-color:#f5f5f5; }
.nc-cover-label { position:absolute; top:6px; right:6px; font-size:9px; color:#fff; text-shadow:0 1px 3px rgba(0,0,0,0.5); }
.nc-empty { text-align:center; font-size:12px; color:#aaa; padding:40px 0; }

.tabbar { position:fixed; bottom:calc(12px + env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%); width:356px; height:53px; box-sizing:border-box; padding:6px 8px; background:#f8f8f8; border:1px solid #fff; border-radius:31px; box-shadow:0 5px 13px 3px rgba(0,0,0,0.05); display:flex; align-items:center; z-index:100; }
.tab-item { position:relative; flex:1; height:39px; box-sizing:border-box; display:flex; align-items:center; justify-content:center; border-radius:19px; font-size:9px; font-weight:500; color:#8d8d8d; line-height:1; white-space:nowrap; }
.tab-item.active { flex:0 0 auto; padding:0 20px; background:#e9e9e9; font-size:11px; font-weight:800; color:#000; }
</style>
