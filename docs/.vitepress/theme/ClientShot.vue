<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import { clientRegions } from './clientRegions'
import { commandRegions, commandTabs } from './commandRegions'

const props = defineProps<{
  file: string
  alt: string
  caption: string
  command?: boolean
  imageSrc?: string
}>()
const { localeIndex } = useData()
const en = computed(() => localeIndex.value === 'en')
const base = computed(() => props.file.replace(/(?:-(?:zh|en))?\.[^.]+$/, ''))
const tabs = computed(() => props.command ? commandTabs[base.value] : undefined)
const tab = ref(0)
const current = computed(() => tabs.value?.[tab.value])
const key = computed(() => current.value?.key ?? base.value)
const alt = computed(() => current.value
  ? props.alt + ' · ' + (en.value ? current.value.en : current.value.zh)
  : props.alt)
const regions = computed(() =>
  (props.command ? commandRegions : clientRegions)[key.value]?.map(
    (area) => {
      const [title, text] = en.value ? area.en : area.zh
      const box = en.value && area.enBox ? area.enBox : area.box
      const [x, y, w, h] = box
      const [cx, cy] = area.pin ?? [x + w / 2, y + h / 2]
      const pin = {
        left: `clamp(15px, ${cx}%, 100% - 15px)`,
        top: `clamp(15px, ${cy}%, 100% - 15px)`
      }
      const highlight = {
        left: x + '%',
        top: y + '%',
        width: w + '%',
        height: h + '%'
      }
      return { title, text, pin, highlight }
    }
  )
)
const active = ref(0)
watch(() => props.file, () => { tab.value = 0 })
watch(key, () => { active.value = 0 })
const selected = computed(() => regions.value?.[active.value])
const src = computed(() => {
  if (props.imageSrc) return props.imageSrc
  const file = current.value ? props.file.replace(base.value, key.value) : props.file
  return withBase((props.command ? '/command-shots/' : '/client-shots/') + file)
})
const dialog = ref<HTMLDialogElement>()
const actualSize = ref(false)
const enlarge = computed(() => (en.value ? 'Enlarge image' : '点击放大'))
</script>

<template>
  <figure class="client-shot" :class="{ 'command-shot': command }">
    <div v-if="tabs" class="area-list panel-tabs" role="group" :aria-label="en ? 'Panel views' : '切换面板截图'">
      <button
        v-for="(view, i) in tabs"
        :key="view.key"
        type="button"
        :aria-pressed="tab === i"
        @click="tab = i"
      >{{ en ? view.en : view.zh }}</button>
    </div>
    <div class="shot-frame">
      <button
        type="button"
        class="preview"
        aria-haspopup="dialog"
        :aria-label="enlarge + ' · ' + alt"
        @click="dialog?.showModal()"
      >
        <img :key="src" :src="src" :alt="alt" loading="lazy" decoding="async" />
      </button>
      <template v-if="selected">
        <span class="highlight" :style="selected.highlight" />
        <button
          v-for="(area, i) in regions"
          :key="area.title"
          type="button"
          class="pin"
          :style="area.pin"
          :aria-label="i + 1 + ' · ' + area.title"
          :title="area.title"
          :aria-pressed="active === i"
          @click="active = i"
        >
          {{ i + 1 }}
        </button>
      </template>
    </div>
    <div v-if="selected" class="guide">
      <div class="area-list">
        <button
          v-for="(area, i) in regions"
          :key="area.title"
          type="button"
          :aria-pressed="active === i"
          @click="active = i"
        >
          {{ i + 1 }} · {{ area.title }}
        </button>
      </div>
      <div class="area-text" aria-live="polite">{{ selected.text }}</div>
    </div>
    <figcaption>
      <span>{{ caption }}</span>
      <button type="button" aria-haspopup="dialog" @click="dialog?.showModal()">
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="M7 10h6m-3-3v6m5-1 6 7" />
        </svg>
        {{ enlarge }}
      </button>
    </figcaption>
    <dialog
      ref="dialog"
      :aria-label="alt"
      @click.self="dialog?.close()"
      @close="actualSize = false"
    >
      <div class="controls">
        <button
          type="button"
          :aria-pressed="actualSize"
          @click="actualSize = !actualSize"
        >
          {{
            actualSize
              ? en
                ? 'Fit to window'
                : '适应窗口'
              : en
                ? 'Actual size'
                : '原始尺寸'
          }}
        </button>
        <button type="button" autofocus @click="dialog?.close()">
          {{ en ? 'Close' : '关闭' }} ×
        </button>
      </div>
      <div
        class="viewer"
        :class="{ full: actualSize }"
        @click="dialog?.close()"
      >
        <img :src="src" :alt="alt" />
      </div>
    </dialog>
  </figure>
</template>

<style scoped>
.client-shot {
  margin: 22px 0 28px;
}
.shot-frame {
  position: relative;
  width: fit-content;
  max-width: 100%;
  margin: auto;
}
.preview {
  display: block;
  max-width: 100%;
  margin: auto;
  cursor: zoom-in;
  border-radius: 9px;
  border: 1px solid var(--vp-c-divider);
  overflow: hidden;
}
.preview:hover {
  border-color: var(--vp-c-brand-1);
}
.preview img {
  display: block;
  margin: 0;
  max-width: 100%;
  height: auto;
}
.command-shot .preview img {
  width: auto;
  max-height: 680px;
}
.highlight {
  position: absolute;
  pointer-events: none;
  border: 2px solid #e3540d;
  box-shadow: inset 0 0 0 1px #fff9;
  border-radius: 6px;
}
.pin {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 28px;
  height: 28px;
  border: 2px solid white;
  color: white;
  font: 700 14px/1 var(--vp-font-family-base);
  border-radius: 50%;
  background: #273342;
  box-shadow: 0 1px 5px #0006;
}
.pin[aria-pressed='true'],
.pin:hover {
  background: #bb4209;
}
.guide {
  margin-top: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 9px;
  overflow: hidden;
}
.area-list {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  padding: 6px;
  background: var(--vp-c-bg-soft);
}
.panel-tabs {
  margin-bottom: 12px;
  border-radius: 9px;
  justify-content: center;
}
.area-list button {
  padding: 4px 9px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 5px;
}
.area-list button:hover,
.area-list button[aria-pressed='true'] {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.area-text {
  padding: 12px 15px;
  font-size: 15px;
  line-height: 1.7;
}
@media (max-width: 600px) {
  .pin {
    width: 24px;
    height: 24px;
    font-size: 12px;
  }
}
figcaption,
.controls,
figcaption button {
  display: flex;
  align-items: center;
}
figcaption {
  margin-top: 9px;
  gap: 6px 14px;
  flex-wrap: wrap;
  font-size: 14px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}
figcaption span {
  flex: 1 1 260px;
}
figcaption button {
  gap: 4px;
  color: var(--vp-c-brand-1);
  font-weight: 500;
}
button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
dialog {
  margin: auto;
  padding: 0;
  max-width: 96vw;
  max-height: 96dvh;
  border: none;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border-radius: 10px;
}
dialog::backdrop {
  background: rgb(0 0 0 / 78%);
}
.controls {
  justify-content: flex-end;
  gap: 16px;
  padding: 0 16px;
  height: 46px;
  font-size: 14px;
}
.controls button:hover {
  color: var(--vp-c-brand-1);
}
.viewer {
  overflow: auto;
  max-height: calc(96dvh - 46px);
  cursor: zoom-out;
}
.viewer img {
  margin: auto;
  max-width: 96vw;
  max-height: calc(96dvh - 46px);
  object-fit: contain;
}
.viewer.full img {
  max-width: none;
  max-height: none;
}
</style>
