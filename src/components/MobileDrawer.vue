<script setup lang="ts">
import { useWindowSize } from '@vueuse/core'
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'
import { computed, ref, watch } from 'vue'

import { resolveEditorProfile } from '@open-pencil/core'
import { useMessages } from '@open-pencil/vue/i18n'

import { useEditorStore } from '@/app/editor/active-store'
import ChatPanel from '@/components/chat/ChatPanel.vue'
import { HALF_FRAC, HUD_TOP, SWIPE_THRESHOLD, SWIPE_VELOCITY_THRESHOLD } from '@/constants'

import CodePanel from './CodePanel.vue'
import CommentsPanel from './comments/CommentsPanel.vue'
import DesignPanel from './DesignPanel.vue'
import FindPanel from './find/FindPanel.vue'
import LayerTree from './LayerTree/LayerTree.vue'
import PagesPanel from './PagesPanel.vue'
import SlidesPanel from './slides/SlidesPanel.vue'

type Snap = 'closed' | 'half' | 'full'
type DrawerTab = 'layers' | 'design' | 'code' | 'ai'

const store = useEditorStore()
const filmstrip = computed(() => resolveEditorProfile(store.state).filmstrip)
const settings = useMessages('settings')
const panels = useMessages('panels')
const common = useMessages('common')

const { height: windowH } = useWindowSize()

const snap = computed({
  get: (): Snap => store.state.mobileDrawerSnap,
  set: (v: Snap) => {
    store.state.mobileDrawerSnap = v
  }
})

function getDrawerTab(): DrawerTab {
  if (store.state.activeRibbonTab === 'code') return 'code'
  if (store.state.activeRibbonTab === 'ai') return 'ai'
  return store.state.panelMode === 'design' ? 'design' : 'layers'
}

function setDrawerTab(tab: DrawerTab) {
  if (tab === 'code' || tab === 'ai') {
    store.state.activeRibbonTab = tab
    return
  }
  store.state.activeRibbonTab = 'panels'
  store.state.panelMode = tab
}

const isOpen = computed(() => snap.value !== 'closed')

// Keep the sheet rendered at one fixed max height and move it strictly with GPU transform
// so opening/dragging never triggers layout thrashing inside child panels.
const maxSheetHeight = computed(() => Math.max(320, windowH.value - HUD_TOP))
const halfOffsetY = computed(() =>
  Math.max(0, maxSheetHeight.value - Math.round(windowH.value * HALF_FRAC))
)

const dragging = ref(false)
const dragOffsetY = ref(0)
let dragStartY = 0
let dragBaseY = 0
let dragStartTime = 0
let dragPointerId: number | null = null

const restOffsetY = computed(() => {
  if (snap.value === 'full') return 0
  if (snap.value === 'half') return halfOffsetY.value
  return maxSheetHeight.value + 16
})

const currentTranslateY = computed(() => (dragging.value ? dragOffsetY.value : restOffsetY.value))

function close() {
  snap.value = 'closed'
}

function selectTab(tab: DrawerTab) {
  setDrawerTab(tab)
  if (!isOpen.value) snap.value = 'half'
}

function onHandlePointerDown(event: PointerEvent) {
  if (dragPointerId !== null) return
  dragPointerId = event.pointerId
  dragStartY = event.clientY
  dragBaseY = restOffsetY.value
  dragStartTime = performance.now()
  dragOffsetY.value = dragBaseY
  dragging.value = true
  ;(event.currentTarget as HTMLElement | null)?.setPointerCapture(event.pointerId)
}

function onHandlePointerMove(event: PointerEvent) {
  if (!dragging.value || event.pointerId !== dragPointerId) return
  const dy = event.clientY - dragStartY
  dragOffsetY.value = Math.max(0, Math.min(maxSheetHeight.value + 16, dragBaseY + dy))
}

function onHandlePointerUp(event: PointerEvent) {
  if (!dragging.value || event.pointerId !== dragPointerId) return
  const dy = event.clientY - dragStartY
  const elapsed = Math.max(16, performance.now() - dragStartTime)
  const velocityY = (dy / elapsed) * 1000
  ;(event.currentTarget as HTMLElement | null)?.releasePointerCapture(event.pointerId)
  dragPointerId = null
  dragging.value = false

  const isSwipeUp = dy < -SWIPE_THRESHOLD || velocityY < -SWIPE_VELOCITY_THRESHOLD
  const isSwipeDown = dy > SWIPE_THRESHOLD || velocityY > SWIPE_VELOCITY_THRESHOLD

  if (isSwipeUp) {
    snap.value = 'full'
  } else if (isSwipeDown) {
    snap.value = snap.value === 'full' ? 'half' : 'closed'
  } else if (dragOffsetY.value > maxSheetHeight.value * 0.72) {
    snap.value = 'closed'
  } else if (dragOffsetY.value < halfOffsetY.value * 0.5) {
    snap.value = 'full'
  } else {
    snap.value = 'half'
  }
}

// Find opens in the drawer's Layers tab.
watch(store.find.focusRequest, () => {
  setDrawerTab('layers')
  if (!isOpen.value) snap.value = 'half'
})
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-200 ease-out"
    leave-active-class="transition-opacity duration-150 ease-in"
    enter-from-class="opacity-0"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isOpen"
      aria-hidden="true"
      class="fixed inset-0 z-25 bg-black/20"
      @click="close"
    />
  </Transition>

  <div
    data-test-id="mobile-drawer"
    :aria-hidden="!isOpen ? 'true' : undefined"
    class="fixed inset-x-0 bottom-0 z-30 flex flex-col rounded-t-3xl border-t border-border/80 bg-panel pb-[env(safe-area-inset-bottom)] will-change-transform"
    :class="[
      !isOpen && 'pointer-events-none',
      dragging ? 'transition-none' : 'transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]'
    ]"
    :style="{
      height: `${maxSheetHeight}px`,
      transform: `translate3d(0, ${currentTranslateY}px, 0)`
    }"
  >
    <TabsRoot :model-value="getDrawerTab()" class="flex min-h-0 flex-1 flex-col">
      <nav :aria-label="settings.mobilePanelNavigation" class="flex shrink-0 flex-col">
        <div
          class="flex w-full touch-none flex-col items-center pt-2.5 pb-1.5"
          @pointerdown="onHandlePointerDown"
          @pointermove="onHandlePointerMove"
          @pointerup="onHandlePointerUp"
          @pointercancel="onHandlePointerUp"
        >
          <div class="h-1.5 w-10 rounded-full bg-muted/35" />
        </div>

        <div class="flex items-center gap-2 border-b border-border/60 px-3 pb-2.5">
          <TabsList class="scrollbar-none flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
            <TabsTrigger
              data-test-id="mobile-ribbon-layers"
              value="layers"
              class="flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border-none bg-transparent px-3 text-muted transition-colors outline-none select-none data-[state=active]:bg-hover data-[state=active]:text-primary"
              @click="selectTab('layers')"
            >
              <icon-lucide-layers-2 class="size-[18px]" />
            </TabsTrigger>

            <TabsTrigger
              data-test-id="mobile-ribbon-design"
              value="design"
              class="flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border-none bg-transparent px-3 text-muted transition-colors outline-none select-none data-[state=active]:bg-hover data-[state=active]:text-primary"
              @click="selectTab('design')"
            >
              <icon-lucide-sliders-horizontal class="size-[18px]" />
            </TabsTrigger>

            <TabsTrigger
              data-test-id="mobile-ribbon-code"
              value="code"
              class="flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border-none bg-transparent px-3 text-muted transition-colors outline-none select-none data-[state=active]:bg-hover data-[state=active]:text-primary"
              @click="selectTab('code')"
            >
              <icon-lucide-code-xml class="size-[18px]" />
            </TabsTrigger>

            <TabsTrigger
              data-test-id="mobile-ribbon-ai"
              value="ai"
              class="flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border-none bg-transparent px-3 text-muted transition-colors outline-none select-none data-[state=active]:bg-hover data-[state=active]:text-primary"
              @click="selectTab('ai')"
            >
              <icon-lucide-sparkles class="size-[18px]" />
            </TabsTrigger>
          </TabsList>

          <button
            type="button"
            data-test-id="mobile-drawer-close"
            :aria-label="common.close"
            class="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-none bg-hover/70 text-surface transition-colors active:bg-hover"
            @click="close"
          >
            <icon-lucide-x class="size-[18px]" />
          </button>
        </div>
      </nav>

      <div
        v-if="isOpen"
        data-test-id="mobile-drawer-content"
        class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 pb-20"
      >
        <TabsContent value="layers" class="mt-0 h-full data-[state=inactive]:hidden">
          <FindPanel v-if="store.find.isOpen.value" class="h-full" />
          <div v-else data-test-id="mobile-drawer-layers" class="flex h-full flex-col">
            <SlidesPanel v-if="filmstrip" />
            <PagesPanel v-else />
            <div class="border-t border-border" />
            <header class="shrink-0 px-4 py-2.5 text-xs font-semibold text-muted">
              {{ panels.layers }}
            </header>
            <LayerTree class="min-h-0 flex-1" />
          </div>
        </TabsContent>

        <TabsContent value="design" class="mt-0 h-full data-[state=inactive]:hidden">
          <div data-test-id="mobile-drawer-design" class="flex h-full flex-col">
            <CommentsPanel v-if="store.state.activeTool === 'COMMENT'" />
            <DesignPanel v-else />
          </div>
        </TabsContent>

        <TabsContent value="code" class="mt-0 h-full data-[state=inactive]:hidden">
          <div data-test-id="mobile-drawer-code" class="flex h-full flex-col">
            <CodePanel :active="isOpen && getDrawerTab() === 'code'" />
          </div>
        </TabsContent>

        <TabsContent value="ai" class="mt-0 h-full data-[state=inactive]:hidden">
          <div data-test-id="mobile-drawer-ai" class="flex h-full flex-col">
            <ChatPanel />
          </div>
        </TabsContent>
      </div>
    </TabsRoot>
  </div>
</template>
