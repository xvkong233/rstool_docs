/// <reference types="vitepress/client" />

import type { EnhanceAppContext } from 'vitepress'
import Theme from 'vitepress/theme'
import './style.css'
import LanguageToggle from './LanguageToggle.vue'
import ClientShot from './ClientShot.vue'

export default {
  ...Theme,
  enhanceApp(ctx: EnhanceAppContext) {
    Theme.enhanceApp?.(ctx)
    ctx.app.component('LanguageToggle', LanguageToggle)
    ctx.app.component('ClientShot', ClientShot)
  }
}
