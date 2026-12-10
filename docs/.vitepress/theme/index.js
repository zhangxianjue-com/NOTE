import DefaultTheme from 'vitepress/theme'
import 'markdown-it-tree/style.css'
import 'markdown-it-tree/vitepress.css'
import './style.css'
import { setupFaqModal, closeFaqModal } from 'markdown-it-tree/client'

export default {
  extends: DefaultTheme,
  enhanceApp({ router }) {
    if (typeof window !== 'undefined') {
      setupFaqModal({ contentClass: 'vp-doc' })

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
