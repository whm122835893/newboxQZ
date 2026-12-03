<template>
  <div class="pr-root" ref="rootEl"
       @touchstart="onTouchStart"
       @touchmove="onTouchMove"
       @touchend="onTouchEnd"
       @touchcancel="onTouchEnd">
    <!-- 复刻 mescroll-body-content：translateY 跟随下拉 -->
    <div class="pr-content" ref="contentEl"
         :style="contentStyle">
      <!-- 复刻 mescroll-downwarp：absolute top:-100%，随内容下移露出 -->
      <div class="mescroll-downwarp" :style="{ background: bgColor, color: textColor }">
        <div class="downwarp-content">
          <!-- lottie 模式：downHight>0 时挂载 c-lottie（60×36，autoPlay loop） -->
          <div v-if="mode === 'lottie' && downHight > 0" ref="lottieEl" class="downwarp-lottie"></div>
          <!-- text 模式：16px 圆环 + 14px 文案 -->
          <template v-else-if="mode === 'text'">
            <span class="downwarp-progress"
                  :class="{ 'mescroll-rotate': isLoading }"
                  :style="{ transform: isLoading ? '' : downRotate, borderColor: textColor }"></span>
            <span class="downwarp-tip">{{ downText }}</span>
          </template>
        </div>
      </div>
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import lottie from 'lottie-web/build/player/lottie_light'

export default {
  name: 'PullRefresh',
  props: {
    // 'lottie' = 源站样式A（首页/市场/公告/我的/合成/活动中心）
    // 'text'   = 源站样式B（寄售列表/我的藏品等，mescroll 默认圆环+文案）
    mode: { type: String, default: 'text' },
    // text 模式文字与圆环颜色：默认 gray；我的藏品持有中为 #FFBB56
    textColor: { type: String, default: 'gray' },
    bgColor: { type: String, default: 'transparent' },
    // 自定义文案（默认 mescroll 值；传空字符串则不显示文案，复刻持有中/已售出配置）
    textInOffset: { type: String, default: '下拉刷新' },
    textOutOffset: { type: String, default: '释放更新' },
    textLoading: { type: String, default: '加载中 ...' },
    offset: { type: Number, default: 80 },
    minAngle: { type: Number, default: 45 },
    inOffsetRate: { type: Number, default: 1 },
    outOffsetRate: { type: Number, default: 0.2 },
    // 源站 endDownRefresh(t, 2000)：数据完成后停留 2000ms 再收起
    endDelay: { type: Number, default: 2000 }
  },
  emits: ['refresh'],
  setup (props, { emit, expose }) {
    const rootEl = ref(null)
    const contentEl = ref(null)
    const lottieEl = ref(null)
    const downHight = ref(0)
    const isLoading = ref(false)
    const isReset = ref(false)

    let startPoint = null
    let startTop = 0
    let lastPoint = null
    let startAngle = 0
    let inTouchend = false
    let isMoveDown = false
    let movetype = 0
    let isDownScrolling = false
    let anim = null

    const downRate = computed(() => downHight.value / props.offset)
    const downRotate = computed(() => 'rotate(' + 360 * downRate.value + 'deg)')
    const downText = computed(() => {
      if (isLoading.value) return props.textLoading
      return downHight.value >= props.offset ? props.textOutOffset : props.textInOffset
    })
    const contentStyle = computed(() => ({
      transform: downHight.value > 0 ? 'translateY(' + downHight.value + 'px)' : '',
      // 源站：downLoadType 3(加载中)/4(结束复位) 时才有 transform 300ms，回弹瞬时归位
      transition: (isLoading.value || isReset.value) ? 'transform 300ms' : ''
    }))

    function getPoint (t) {
      if (!t) return { x: 0, y: 0 }
      if (t.touches && t.touches[0]) return { x: t.touches[0].pageX, y: t.touches[0].pageY }
      if (t.changedTouches && t.changedTouches[0]) return { x: t.changedTouches[0].pageX, y: t.changedTouches[0].pageY }
      return { x: t.clientX || 0, y: t.clientY || 0 }
    }
    function getAngle (a, b) {
      const dx = Math.abs(a.x - b.x)
      const dy = Math.abs(a.y - b.y)
      const d = Math.sqrt(dx * dx + dy * dy)
      return d === 0 ? 0 : Math.asin(dy / d) / Math.PI * 180
    }
    function getScrollTop () {
      return window.scrollY || document.documentElement.scrollTop || 0
    }

    function onTouchStart (e) {
      if (isDownScrolling) return
      startPoint = getPoint(e)
      startTop = getScrollTop()
      lastPoint = startPoint
      startAngle = 0
      inTouchend = false
      isMoveDown = false
      movetype = 0
      // 松手回弹后清除 transition
      if (contentEl.value) contentEl.value.style.transition = ''
    }

    function onTouchMove (e) {
      if (isDownScrolling) return
      const scrollTop = getScrollTop()
      const point = getPoint(e)
      const dy = point.y - startPoint.y
      // mescroll 判定：页面在顶部、向下滑、未在 touchend 后
      if (!(dy > 0 && scrollTop <= 0 && !inTouchend)) return
      // 角度判定（首帧）：< minAngle 视为横向滑动，不触发
      if (!startAngle) startAngle = getAngle(lastPoint, point)
      if (startAngle < props.minAngle) return
      isMoveDown = true
      e.preventDefault()
      const step = point.y - lastPoint.y
      if (downHight.value < props.offset) {
        movetype = 1
        downHight.value += step * props.inOffsetRate
      } else {
        movetype = 2
        downHight.value += step > 0 ? step * props.outOffsetRate : step
      }
      downHight.value = Math.round(downHight.value)
      lastPoint = point
    }

    function onTouchEnd () {
      if (isDownScrolling) return
      if (!isMoveDown) return
      isMoveDown = false
      movetype = 0
      if (downHight.value >= props.offset) {
        triggerDownScroll()
      } else {
        // 回弹：transition 300ms 归零
        downHight.value = 0
      }
    }

    function triggerDownScroll () {
      isDownScrolling = true
      isLoading.value = true
      // 锁定在 offset 位置
      downHight.value = props.offset
      if (props.mode === 'lottie') {
        // c-lottie 挂载后加载 fefresh.json，autoPlay + loop
        requestAnimationFrame(() => {
          if (!lottieEl.value) return
          anim = lottie.loadAnimation({
            container: lottieEl.value,
            path: '/static/fefresh.json',
            renderer: 'svg',
            autoplay: true,
            loop: true
          })
        })
      }
      emit('refresh', done)
    }

    function done () {
      // 源站 endDownRefresh 默认 2000ms 后 endSuccess → 300ms 收起
      setTimeout(() => {
        if (anim) { anim.destroy(); anim = null }
        isReset.value = true
        downHight.value = 0
        setTimeout(() => {
          isLoading.value = false
          isReset.value = false
          isDownScrolling = false
        }, 350)
      }, props.endDelay)
    }

    function contentStyleNoop () {}

    expose({ done, triggerRefresh: triggerDownScroll })

    return {
      rootEl, contentEl, lottieEl,
      downHight, isLoading, downRotate, downText, contentStyle,
      onTouchStart, onTouchMove, onTouchEnd
    }
  }
}
</script>

<style scoped>
.pr-root { position: relative; }
.pr-content { position: relative; }

/* 复刻源站 mescroll-downwarp CSS（rpx 按 750→390 换算） */
.mescroll-downwarp {
  position: absolute;
  top: -100%;
  left: 0;
  width: 100%;
  height: 100%;
  text-align: center;
}
.mescroll-downwarp .downwarp-content {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  min-height: 30px;
  padding: 10px 0;
  text-align: center;
}
.downwarp-lottie { display: inline-block; width: 60px; height: 36px; }
.downwarp-progress {
  display: inline-block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1px solid grey;
  border-bottom-color: transparent !important;
  vertical-align: middle;
}
.downwarp-tip {
  display: inline-block;
  font-size: 14px;
  vertical-align: middle;
  margin-left: 8px;
}
.mescroll-rotate {
  animation: prDownRotate 0.6s linear infinite;
}
@keyframes prDownRotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}
</style>
