import DefaultTheme from 'vitepress/theme'
import 'markdown-it-tree/style.css'
import 'markdown-it-tree/vitepress.css'
import './style.css'
import PasswordGate from './components/PasswordGate.vue'
import { setupFaqModal, closeFaqModal } from 'markdown-it-tree/client'

const AUTH_KEY = 'shushu-auth'

function isShushu(path) {
  return path.includes('/shushu/')
}

// 术数模块入口页（/shushu/ 或 /shushu/index.html）不拦截
function isShushuEntry(path) {
  const p = path.split('#')[0].split('?')[0]
  return /\/shushu(\/|\/index\.html)?$/.test(p)
}

function authed() {
  return localStorage.getItem(AUTH_KEY) === '1'
}

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router }) {
    app.component('PasswordGate', PasswordGate)

    // 直接访问 /shushu/ 子页面（未解锁）→ 回入口页输密码
    if (typeof window !== 'undefined') {
      setupFaqModal({ contentClass: 'vp-doc' })

      const path = window.location.pathname
      if (isShushu(path) && !isShushuEntry(path) && !authed()) {
        window.location.replace(path.replace(/\/shushu\/.*$/, '/shushu/'))
      }

      // 站内跳转同样拦截
      router.onBeforeRouteChange = (to) => {
        if (isShushu(to) && !isShushuEntry(to) && !authed()) {
          router.go(to.replace(/\/shushu\/.*$/, '/shushu/'))
          return false
        }
        return true
      }

      // FAQ 弹窗在路由切换时关闭（保留已有钩子）
      const previousAfterRouteChanged = router.onAfterRouteChanged
      router.onAfterRouteChanged = (...args) => {
        closeFaqModal()
        if (typeof previousAfterRouteChanged === 'function') {
          previousAfterRouteChanged(...args)
        }
      }
    }
  },
}
