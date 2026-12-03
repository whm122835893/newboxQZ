import { createRouter, createWebHashHistory } from 'vue-router'

// 逐页复刻：当前已完成页面路由。后续页面确认后再逐个添加。
const routes = [
  {
    path: '/',
    redirect: '/pages/index/index'
  },
  {
    path: '/pages/index/index',
    name: 'index',
    component: () => import('../views/Index.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/pages/market/market',
    name: 'market',
    component: () => import('../views/Market.vue'),
    meta: { title: '市场' }
  },
  {
    path: '/pages/compound/task',
    name: 'activity',
    component: () => import('../views/Activity.vue'),
    meta: { title: '活动' }
  },
  {
    path: '/pages/notice/notice',
    name: 'notice',
    component: () => import('../views/Notice.vue'),
    meta: { title: '公告' }
  },
  {
    path: '/pages/my/my',
    name: 'my',
    component: () => import('../views/My.vue'),
    meta: { title: '我的' }
  },
  {
    path: '/pages/login/login',
    name: 'login',
    component: () => import('../views/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/pages/login/register',
    name: 'register',
    component: () => import('../views/Register.vue'),
    meta: { title: '注册' }
  },
  {
    path: '/pages/login/verification',
    name: 'verification',
    component: () => import('../views/CodeLogin.vue'),
    meta: { title: '验证码登录' }
  },
  {
    path: '/pages/login/forgetPwd',
    name: 'forgetPwd',
    component: () => import('../views/ForgetPwd.vue'),
    meta: { title: '忘记密码' }
  },
  {
    path: '/pages/login/setPwd',
    name: 'setPwd',
    component: () => import('../views/SetPwd.vue'),
    meta: { title: '设置密码' }
  },
  {
    path: '/pages/my/setting',
    name: 'setting',
    component: () => import('../views/Setting.vue'),
    meta: { title: '设置' }
  },
  {
    path: '/pages/my/info',
    name: 'info',
    component: () => import('../views/Info.vue'),
    meta: { title: '个人信息' }
  },
  {
    path: '/pages/my/vip',
    name: 'vip',
    component: () => import('../views/Vip.vue'),
    meta: { title: '会员中心' }
  },
  {
    path: '/pages/wallet/wallet',
    name: 'wallet',
    component: () => import('../views/Wallet.vue'),
    meta: { title: '我的钱包' }
  },
  {
    path: '/pages/my/depositinquiry',
    name: 'depositinquiry',
    component: () => import('../views/DepositInquiry.vue'),
    meta: { title: '存证查询' }
  },
  {
    path: '/pages/my/join',
    name: 'join',
    component: () => import('../views/Join.vue'),
    meta: { title: '加入社群' }
  },
  {
    path: '/pages/my/about',
    name: 'about',
    component: () => import('../views/About.vue'),
    meta: { title: '关于我们' }
  },
  {
    path: '/pages/my/privacy',
    name: 'privacy',
    component: () => import('../views/Privacy.vue'),
    meta: { title: '隐私设置' }
  },
  {
    path: '/pages/my/service',
    name: 'service',
    component: () => import('../views/Service.vue'),
    meta: { title: '客服' }
  },
  {
    path: '/pages/my/flowDoc',
    name: 'flowDoc',
    component: () => import('../views/FlowDoc.vue'),
    meta: { title: '流转记录' }
  },
  {
    path: '/pages/my/cancellation',
    name: 'cancellation',
    component: () => import('../views/Cancellation.vue'),
    meta: { title: '注销账号申请' }
  },
  {
    path: '/pages/my/enablingcenter',
    name: 'enablingcenter',
    component: () => import('../views/EnablingCenter.vue'),
    meta: { title: '赋能中心' }
  },
  {
    path: '/pages/my/address/list',
    name: 'addressList',
    component: () => import('../views/AddressList.vue'),
    meta: { title: '收货地址' }
  },
  {
    path: '/pages/my/address/edit',
    name: 'addressEdit',
    component: () => import('../views/AddressEdit.vue'),
    meta: { title: '添加收货地址' }
  },
  {
    path: '/pages/my/actionPwd/setPwd',
    name: 'actionPwdSetPwd',
    component: () => import('../views/ActionPwd.vue'),
    meta: { title: '设置操作密码' }
  },
  {
    path: '/pages/my/actionPwd/getCode',
    name: 'actionPwdGetCode',
    component: () => import('../views/ActionPwdCode.vue'),
    meta: { title: '修改操作密码' }
  },
  {
    path: '/pages/myCollection/myCollection',
    name: 'myCollection',
    component: () => import('../views/MyCollection.vue'),
    meta: { title: '我的资产' }
  },
  {
    path: '/pages/myCollection/collectionDetails',
    name: 'collectionDetails',
    component: () => import('../views/CollectionDetails.vue'),
    meta: { title: '藏品详情' }
  },
  {
    path: '/pages/myCollection/search',
    name: 'collectionSearch',
    component: () => import('../views/CollectionSearch.vue'),
    meta: { title: '我的收藏' }
  },
  {
    path: '/pages/myCollection/soldAssets',
    name: 'soldAssets',
    component: () => import('../views/SoldAssets.vue'),
    meta: { title: '已售出资产' }
  },
  {
    path: '/pages/myCollection/foldCollection/list',
    name: 'foldList',
    component: () => import('../views/FoldList.vue'),
    meta: { title: '折叠藏品列表' }
  },
  {
    path: '/pages/myCollection/foldCollection/select',
    name: 'foldSelect',
    component: () => import('../views/FoldSelect.vue'),
    meta: { title: '移入藏品' }
  },
  {
    path: '/pages/product/collection',
    name: 'productCollection',
    component: () => import('../views/ProductCollection.vue'),
    meta: { title: '产品藏品' }
  },
  {
    path: '/pages/order/list',
    name: 'orderList',
    component: () => import('../views/OrderList.vue'),
    meta: { title: '订单列表' }
  },
  {
    path: '/pages/order/defaultDetail',
    name: 'orderDetail',
    component: () => import('../views/OrderDetail.vue'),
    meta: { title: '订单详情' }
  },
  {
    path: '/pages/order/orderSubmit',
    name: 'orderSubmit',
    component: () => import('../views/OrderSubmit.vue'),
    meta: { title: '确认订单' }
  },
  {
    path: '/pages/order/beg/list',
    name: 'begList',
    component: () => import('../views/BegList.vue'),
    meta: { title: '我的求购' }
  },
  {
    path: '/pages/order/beg/info',
    name: 'begInfo',
    component: () => import('../views/BegInfo.vue'),
    meta: { title: '求购订单详情' }
  },
  {
    path: '/pages/order/entrust/list',
    name: 'entrustList',
    component: () => import('../views/EntrustList.vue'),
    meta: { title: '我的委托' }
  },
  {
    path: '/pages/order/entrust/info',
    name: 'entrustInfo',
    component: () => import('../views/EntrustInfo.vue'),
    meta: { title: '委托订单详情' }
  },
  {
    path: '/pages/blindBox/index',
    name: 'blindBoxIndex',
    component: () => import('../views/BlindBoxIndex.vue'),
    meta: { title: '我的盲盒' }
  },
  {
    path: '/pages/blindBox/openRecord',
    name: 'openRecord',
    component: () => import('../views/OpenRecord.vue'),
    meta: { title: '开盒记录' }
  },
  {
    path: '/pages/blindBox/result',
    name: 'boxResult',
    component: () => import('../views/BoxResult.vue'),
    meta: { title: '盲盒结果' }
  },
  {
    path: '/pages/blindBox/result2',
    name: 'boxResult2',
    component: () => import('../views/BoxResult2.vue'),
    meta: { title: '盲盒结果' }
  },
  {
    path: '/pages/compound/compound',
    name: 'compound',
    component: () => import('../views/Compound.vue'),
    meta: { title: '合成活动' }
  },
  {
    path: '/pages/compound/record',
    name: 'compoundRecord',
    component: () => import('../views/CompoundRecord.vue'),
    meta: { title: '活动记录' }
  },
  {
    path: '/pages/compound/result',
    name: 'compoundResult',
    component: () => import('../views/CompoundResult.vue'),
    meta: { title: '合成结果' }
  },
  {
    path: '/pages/compound/schemeDetails',
    name: 'schemeDetails',
    component: () => import('../views/SchemeDetails.vue'),
    meta: { title: '合成活动' }
  },
  {
    path: '/pages/lottery/lottery',
    name: 'lottery',
    component: () => import('../views/Lottery.vue'),
    meta: { title: '抽奖活动' }
  },
  {
    path: '/pages/lottery/record',
    name: 'lotteryRecord',
    component: () => import('../views/LotteryRecord.vue'),
    meta: { title: '抽奖记录' }
  },
  {
    path: '/pages/lottery/rule',
    name: 'lotteryRule',
    component: () => import('../views/LotteryRule.vue'),
    meta: { title: '活动规则' }
  },
  {
    path: '/pages/activity/record',
    name: 'activityRecord',
    component: () => import('../views/ActivityRecord.vue'),
    meta: { title: '中签记录' }
  },
  {
    path: '/pages/activeSelected/activeSelected',
    name: 'activeSelected',
    component: () => import('../views/ActiveSelected.vue'),
    meta: { title: '活动中心' }
  },
  {
    path: '/pages/invitation/invitation',
    name: 'invitation',
    component: () => import('../views/Invitation.vue'),
    meta: { title: '邀请好友' }
  },
  {
    path: '/pages/invitation/invitationrecord',
    name: 'inviteRecord',
    component: () => import('../views/InviteRecord.vue'),
    meta: { title: '邀请列表' }
  },
  {
    path: '/pages/leaderboard/leaderboard',
    name: 'leaderboard',
    component: () => import('../views/Leaderboard.vue'),
    meta: { title: '名人堂' }
  },
  {
    path: '/pages/leaderboard/hotList',
    name: 'hotList',
    component: () => import('../views/HotList.vue'),
    meta: { title: '热门榜' }
  },
  {
    path: '/pages/kline/info',
    name: 'klineInfo',
    component: () => import('../views/KlineInfo.vue'),
    meta: { title: '详情' }
  },
  {
    path: '/pages/kline/buy',
    name: 'klineBuy',
    component: () => import('../views/KlineBuy.vue'),
    meta: { title: '购买' }
  },
  {
    path: '/pages/sign/index',
    name: 'signIn',
    component: () => import('../views/SignIn.vue'),
    meta: { title: '每日签到' }
  },
  {
    path: '/pages/certification/certification',
    name: 'certification',
    component: () => import('../views/Certification.vue'),
    meta: { title: '实名认证' }
  },
  {
    path: '/pages/certification/certificationStatus',
    name: 'certStatus',
    component: () => import('../views/CertStatus.vue'),
    meta: { title: '认证结果' }
  },
  {
    path: '/pages/shop/shop',
    name: 'pointsShop',
    component: () => import('../views/PointsShop.vue'),
    meta: { title: '积分商城' }
  },
  {
    path: '/pages/shop/detailList',
    name: 'pointsDetail',
    component: () => import('../views/PointsDetail.vue'),
    meta: { title: '积分明细' }
  },
  {
    path: '/pages/shop/exchange',
    name: 'exchange',
    component: () => import('../views/Exchange.vue'),
    meta: { title: '积分兑换' }
  },
  // 批次18：商品详情-藏品/商品，源站 crystal_goods/info 返回"商品不存在"并重定向首页，按源站行为重定向（不臆造内容）
  { path: '/pages/shop/detail/collection', redirect: '/pages/index/index' },
  { path: '/pages/shop/detail/goods', redirect: '/pages/index/index' },
  // 批次19：兑换记录 / 分类管理 / 市场搜索 / 市场详情（源站废弃路由重定向首页）
  {
    path: '/pages/shop/record',
    name: 'exchangeRecord',
    component: () => import('../views/ExchangeRecord.vue'),
    meta: { title: '兑换记录' }
  },
  {
    path: '/pages/market/categoryManager',
    name: 'categoryManager',
    component: () => import('../views/CategoryManager.vue'),
    meta: { title: '分类' }
  },
  {
    path: '/pages/market/search',
    name: 'marketSearch',
    component: () => import('../views/MarketSearch.vue'),
    meta: { title: '市场搜索' }
  },
  // 市场寄售详情：源站实际有内容（点击寄售列表条目进入），非废弃路由
  {
    path: '/pages/market/detail',
    name: 'marketDetail',
    component: () => import('../views/MarketDetail.vue'),
    meta: { title: '寄售详情' }
  },
  // 批次20：商品列表（藏品详情）/ 出售信息 / 提交求购
  {
    path: '/pages/market/marketGoodsList',
    name: 'marketGoodsList',
    component: () => import('../views/MarketGoodsList.vue'),
    meta: { title: '藏品详情' }
  },
  {
    path: '/pages/market/sellInfo',
    name: 'sellInfo',
    component: () => import('../views/SellInfo.vue'),
    meta: { title: '出售信息' }
  },
  {
    path: '/pages/market/submitBegBuy',
    name: 'submitBegBuy',
    component: () => import('../views/SubmitBegBuy.vue'),
    meta: { title: '发起求购' }
  },
  // 批次20：求购(sellBegBuy)带任何参数均重定向首页，源站无有效内容（不臆造）
  { path: '/pages/market/sellBegBuy', redirect: '/pages/index/index' },
  // 批次21：委托购买 / 批量支付 / 公会 / 赠送记录
  {
    path: '/pages/market/submitEntrust',
    name: 'submitEntrust',
    component: () => import('../views/SubmitEntrust.vue'),
    meta: { title: '委托购买' }
  },
  {
    path: '/pages/market/batchPay',
    name: 'batchPay',
    component: () => import('../views/BatchPay.vue'),
    meta: { title: '批量支付' }
  },
  {
    path: '/pages/market/tradeUnion',
    name: 'tradeUnion',
    component: () => import('../views/TradeUnion.vue'),
    meta: { title: 'GM工会' }
  },
  {
    path: '/pages/market/giftRecord',
    name: 'giftRecord',
    component: () => import('../views/GiftRecord.vue'),
    meta: { title: '赠送记录' }
  },
  // 批次22：市值排行 / 公告列表 / 公告详情 / 新闻详情
  {
    path: '/pages/marketCapRanking/marketCapRanking',
    name: 'marketCapRanking',
    component: () => import('../views/MarketCapRanking.vue'),
    meta: { title: '市值排行' }
  },
  {
    path: '/pages/notice/noticeList',
    name: 'noticeList',
    component: () => import('../views/NoticeList.vue'),
    meta: { title: '公告列表' }
  },
  {
    path: '/pages/notice/noticeDetails',
    name: 'noticeDetails',
    component: () => import('../views/NoticeDetails.vue'),
    meta: { title: '官方公告' }
  },
  {
    path: '/pages/notice/newsDetails',
    name: 'newsDetails',
    component: () => import('../views/NewsDetails.vue'),
    meta: { title: '潮玩有话说' }
  },
  // 批次23：公告搜索 / 上墙详情(辟谣详情) / 辟谣发布 / 寄售
  {
    path: '/pages/notice/search',
    name: 'noticeSearch',
    component: () => import('../views/NoticeSearch.vue'),
    meta: { title: '搜索' }
  },
  {
    path: '/pages/notice/wallDetails',
    name: 'wallDetails',
    component: () => import('../views/WallDetails.vue'),
    meta: { title: '辟谣详情' }
  },
  {
    path: '/pages/notice/sendRumor',
    name: 'sendRumor',
    component: () => import('../views/SendRumor.vue'),
    meta: { title: '辟谣' }
  },
  {
    path: '/pages/consignments/consignments',
    name: 'consignments',
    component: () => import('../views/Consignments.vue'),
    meta: { title: '发起寄售' }
  },
  {
    path: '/pages/consignments/myConsignment',
    name: 'myConsignment',
    component: () => import('../views/MyConsignment.vue'),
    meta: { title: '我的寄售' }
  },
  {
    path: '/pages/consignments/search',
    name: 'consignmentSearch',
    component: () => import('../views/ConsignmentSearch.vue'),
    meta: { title: '寄售搜索' }
  },
  {
    path: '/pages/rebate/rebate',
    name: 'rebate',
    component: () => import('../views/Rebate.vue'),
    meta: { title: '返利' }
  },
  {
    path: '/pages/rebate/leaderboard',
    name: 'rebateLeaderboard',
    component: () => import('../views/RebateLeaderboard.vue'),
    meta: { title: '返利榜' }
  },
  {
    path: '/pages/rebate/rebateInviteDetail',
    name: 'rebateInviteDetail',
    component: () => import('../views/InviteDetail.vue'),
    meta: { title: '被邀请人清单' }
  },
  {
    path: '/pages/rank/masterRank',
    name: 'masterRank',
    component: () => import('../views/MasterRank.vue'),
    meta: { title: '大师动态' }
  },
  {
    path: '/pages/rank/userBuy',
    name: 'userBuy',
    component: () => import('../views/UserBuy.vue'),
    meta: { title: 'Ta的动态' }
  },
  // 批次26：转售记录（源站 /pages/regift/record 有内容，标题"转售记录"，非废弃路由）
  {
    path: '/pages/regift/record',
    name: 'regiftRecord',
    component: () => import('../views/RegiftRecord.vue'),
    meta: { title: '转售记录' }
  },
  // 批次26：规则 / 规则详情 / 分享社区
  {
    path: '/pages/rules/rules',
    name: 'rules',
    component: () => import('../views/Rules.vue'),
    meta: { title: '活动规则' }
  },
  {
    path: '/pages/product/ruleDetail',
    name: 'ruleDetail',
    component: () => import('../views/RuleDetail.vue'),
    meta: { title: '申购规则' }
  },
  {
    path: '/pages/draw/communityShare/communityShare',
    name: 'communityShare',
    component: () => import('../views/CommunityShare.vue'),
    meta: { title: '分享' }
  },
  // 批次27：抽奖结果 / 邀请助力 / 分享群 / 抽奖排行
  {
    path: '/pages/draw/drawResult/drawResult',
    name: 'drawResult',
    component: () => import('../views/DrawResult.vue'),
    meta: { title: '中签结果' }
  },
  {
    path: '/pages/draw/InvitationFriendAssist/InvitationFriendAssist',
    name: 'inviteAssist',
    component: () => import('../views/InviteAssist.vue'),
    meta: { title: '邀请好友助力' }
  },
  {
    path: '/pages/draw/shareCommunityGroup/shareCommunityGroup',
    name: 'shareGroup',
    component: () => import('../views/ShareGroup.vue'),
    meta: { title: '分享' }
  },
  {
    path: '/pages/draw/Leaderboard/Leaderboard',
    name: 'drawLeaderboard',
    component: () => import('../views/DrawLeaderboard.vue'),
    meta: { title: '参与人数' }
  },
  // 批次28：辅助页面
  {
    path: '/pages/index/downloadApp',
    name: 'downloadApp',
    component: () => import('../views/DownloadApp.vue'),
    meta: { title: 'APP下载' }
  },
  {
    path: '/pages/index/lanuch',
    name: 'lanuch',
    component: () => import('../views/Lanuch.vue'),
    meta: { title: '' }
  },
  {
    path: '/pages/webview/webview',
    name: 'webview',
    component: () => import('../views/Webview.vue'),
    meta: { title: '' }
  },
  {
    path: '/pages/webview/webview-storage',
    name: 'webviewStorage',
    component: () => import('../views/Webview.vue'),
    meta: { title: '' }
  },
  // 源站已移除的页面（JS chunk 404），按源站真实行为重定向到首页
  { path: '/pages/regift/regift', redirect: '/pages/index/index' }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
