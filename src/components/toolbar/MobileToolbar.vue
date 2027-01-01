<script setup lang="ts">
import { ToolbarRoot } from 'reka-ui'
import { computed, ref, watch } from 'vue'
import IconCode from '~icons/lucide/code-xml'
import IconHand from '~icons/lucide/hand'
import IconLayers from '~icons/lucide/layers-2'
import IconMousePointer2 from '~icons/lucide/mouse-pointer-2'
import IconMoreHorizontal from '~icons/lucide/ellipsis'
import IconPlus from '~icons/lucide/plus'
import IconSlidersHorizontal from '~icons/lucide/sliders-horizontal'
import IconSparkles from '~icons/lucide/sparkles'
import IconX from '~icons/lucide/x'

import type { EditorToolDef, Tool } from '@open-pencil/core'
import { useMessages } from '@open-pencil/vue/i18n'
import { toolbarToolTestId } from '@open-pencil/vue/testing'

import { useEditorStore } from '@/app/editor/active-store'
import { useActionToast } from '@/app/shell/toast/action'
import { useToolbarActions } from '@/components/toolbar/actions'
import type {
  ToolbarActionItem,
  ToolbarUI,
  ToolIconMap,
  ToolLabels
} from '@/components/toolbar/types'

type SubBar = 'none' | 'tools' | 'actions'
type DrawerTab = 'layers' | 'design' | 'code' | 'ai'

const { tools, activeTool, toolIcons, toolLabels } = defineProps<{
  tools: EditorToolDef[]
  activeTool: Tool
  flyoutSelections: ReadonlyMap<Tool, Tool>
  toolIcons: ToolIconMap
  toolLabels: ToolLabels
  toolShortcuts: Readonly<Record<Tool, string>>
  ui?: ToolbarUI
}>()

const emit = defineEmits<{
  setTool: [tool: Tool]
}>()

const store = useEditorStore()
const panels = useMessages('panels')
const common = useMessages('common')
const { editActions, arrangeActions } = useToolbarActions()
const { showActionToast } = useActionToast()

const openSubBar = ref<SubBar>('none')
const hasSelection = computed(() => store.state.selectedIds.size > 0)

// Auto-reveal contextual quick actions when an object is selected (Canva-style),
// unless the user already opened the Tools sub-bar manually.
watch(hasSelection, (selected) => {
  if (selected && openSubBar.value === 'none') {
    openSubBar.value = 'actions'
  } else if (!selected && openSubBar.value === 'actions') {
    openSubBar.value = 'none'
  }
})

// Flatten drawing/insertion tools (excluding SELECT and HAND which have dedicated main-bar buttons).
const drawingTools = computed<Tool[]>(() => {
  const seen = new Set<Tool>(['SELECT', 'HAND'])
  const out: Tool[] = []
  for (const def of tools) {
    if (def.flyout && def.flyout.length > 0) {
      for (const sub of def.flyout) {
        if (!seen.has(sub)) {
          seen.add(sub)
          out.push(sub)
        }
      }
    } else if (!seen.has(def.key)) {
      seen.add(def.key)
      out.push(def.key)
    }
  }
  return out
})

const actionItems = computed<ToolbarActionItem[]>(() => [
  ...editActions.value,
  ...arrangeActions.value
])

const isDrawerOpen = computed(() => store.state.mobileDrawerSnap !== 'closed')

function currentDrawerTab(): DrawerTab {
  if (store.state.activeRibbonTab === 'code') return 'code'
  if (store.state.activeRibbonTab === 'ai') return 'ai'
  return store.state.panelMode === 'design' ? 'design' : 'layers'
}

function openDrawer(tab: DrawerTab) {
  if (isDrawerOpen.value && currentDrawerTab() === tab) {
    store.state.mobileDrawerSnap = 'closed'
    return
  }
  if (tab === 'code' || tab === 'ai') {
    store.state.activeRibbonTab = tab
  } else {
    store.state.activeRibbonTab = 'panels'
    store.state.panelMode = tab
  }
  store.state.mobileDrawerSnap = 'half'
}

function selectMode(tool: 'HAND' | 'SELECT') {
  emit('setTool', tool)
  openSubBar.value = 'none'
}

function toggleSubBar(bar: 'tools' | 'actions') {
  openSubBar.value = openSubBar.value === bar ? 'none' : bar
}

function pickDrawingTool(tool: Tool) {
  emit('setTool', tool)
  showActionToast(toolLabels[tool])
}

function runAction(item: ToolbarActionItem) {
  item.action()
  showActionToast(item.label)
}

const isDrawingToolActive = computed(
  () => activeTool !== 'HAND' && activeTool !== 'SELECT'
)
</script>

<template>
  <ToolbarRoot as-child>
    <div
      data-test-id="mobile-toolbar"
      data-canvas-obstacle
      class="fixed inset-x-0 bottom-0 z-20 flex flex-col"
      @touchstart.stop
    >
      <!-- Contextual Canva-style sub-options bar -->
      <Transition
        enter-active-class="transition-all duration-180 ease-[cubic-bezier(0.22,1,0.36,1)]"
        leave-active-class="transition-all duration-140 ease-in"
        enter-from-class="translate-y-3 opacity-0"
        leave-to-class="translate-y-3 opacity-0"
      >
        <div
          v-if="openSubBar !== 'none'"
          data-test-id="mobile-subbar"
          class="flex items-center gap-1.5 border-t border-border/70 bg-panel/95 px-2.5 py-2 backdrop-blur-xl"
        >
          <div class="scrollbar-none flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
            <template v-if="openSubBar === 'tools'">
              <button
                v-for="tool in drawingTools"
                :key="tool"
                type="button"
                :data-test-id="toolbarToolTestId(tool, true)"
                :aria-label="toolLabels[tool]"
                :aria-pressed="activeTool === tool"
                class="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border-none transition-colors select-none"
                :class="
                  activeTool === tool
                    ? 'bg-accent text-on-accent'
                    : 'bg-hover/55 text-surface active:bg-hover'
                "
                @click="pickDrawingTool(tool)"
              >
                <component :is="toolIcons[tool]" class="size-5" />
              </button>
              <div class="flex shrink-0 items-center gap-1.5 empty:hidden">
                <slot name="end" />
              </div>
            </template>

            <template v-else-if="openSubBar === 'actions'">
              <button
                type="button"
                data-test-id="mobile-subbar-style"
                :aria-label="panels.design"
                class="flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-2xl border-none bg-hover/55 px-3.5 text-xs font-medium text-surface transition-colors active:bg-hover"
                @click="openDrawer('design')"
              >
                <icon-lucide-sliders-horizontal class="size-[18px]" />
                <span>Style</span>
              </button>
              <button
                v-for="item in actionItems"
                :key="item.label"
                type="button"
                :aria-label="item.label"
                class="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border-none bg-hover/55 text-surface transition-colors active:bg-hover"
                @click="runAction(item)"
              >
                <component :is="item.icon" class="size-5" />
              </button>
            </template>
          </div>

          <button
            type="button"
            data-test-id="mobile-subbar-close"
            :aria-label="common.close"
            class="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-none bg-hover/70 text-muted transition-colors active:bg-hover active:text-surface"
            @click="openSubBar = 'none'"
          >
            <IconX class="size-4" />
          </button>
        </div>
      </Transition>

      <!-- Main docked Canva-style bottom bar -->
      <nav
        aria-label="Editor tools"
        data-test-id="mobile-toolbar-container"
        class="scrollbar-none flex items-center gap-1 overflow-x-auto border-t border-border/80 bg-panel px-2 pt-1.5 pb-[calc(env(safe-area-inset-bottom)+0.5rem)]"
      >
        <button
          type="button"
          data-test-id="mobile-tool-hand"
          aria-label="Pan"
          :aria-pressed="activeTool === 'HAND'"
          class="flex h-14 min-w-[58px] flex-1 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-none transition-colors select-none"
          :class="
            activeTool === 'HAND'
              ? 'bg-accent/15 text-primary'
              : 'bg-transparent text-muted active:bg-hover active:text-surface'
          "
          @click="selectMode('HAND')"
        >
          <IconHand class="size-5" />
          <span class="text-[10px] leading-none font-medium">Pan</span>
        </button>

        <button
          type="button"
          data-test-id="mobile-tool-select"
          aria-label="Select"
          :aria-pressed="activeTool === 'SELECT'"
          class="flex h-14 min-w-[58px] flex-1 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-none transition-colors select-none"
          :class="
            activeTool === 'SELECT'
              ? 'bg-accent/15 text-primary'
              : 'bg-transparent text-muted active:bg-hover active:text-surface'
          "
          @click="selectMode('SELECT')"
        >
          <IconMousePointer2 class="size-5" />
          <span class="text-[10px] leading-none font-medium">Select</span>
        </button>

        <button
          type="button"
          data-test-id="mobile-tab-tools"
          aria-label="Tools"
          :aria-expanded="openSubBar === 'tools'"
          class="flex h-14 min-w-[58px] flex-1 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-none transition-colors select-none"
          :class="
            openSubBar === 'tools' || isDrawingToolActive
              ? 'bg-accent/15 text-primary'
              : 'bg-transparent text-muted active:bg-hover active:text-surface'
          "
          @click="toggleSubBar('tools')"
        >
          <IconPlus class="size-5" />
          <span class="text-[10px] leading-none font-medium">Add</span>
        </button>

        <button
          type="button"
          data-test-id="mobile-tab-design"
          aria-label="Style"
          :aria-expanded="isDrawerOpen && currentDrawerTab() === 'design'"
          class="flex h-14 min-w-[58px] flex-1 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-none transition-colors select-none"
          :class="
            isDrawerOpen && currentDrawerTab() === 'design'
              ? 'bg-accent/15 text-primary'
              : 'bg-transparent text-muted active:bg-hover active:text-surface'
          "
          @click="openDrawer('design')"
        >
          <IconSlidersHorizontal class="size-5" />
          <span class="text-[10px] leading-none font-medium">Style</span>
        </button>

        <button
          type="button"
          data-test-id="mobile-tab-layers"
          aria-label="Layers"
          :aria-expanded="isDrawerOpen && currentDrawerTab() === 'layers'"
          class="flex h-14 min-w-[58px] flex-1 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-none transition-colors select-none"
          :class="
            isDrawerOpen && currentDrawerTab() === 'layers'
              ? 'bg-accent/15 text-primary'
              : 'bg-transparent text-muted active:bg-hover active:text-surface'
          "
          @click="openDrawer('layers')"
        >
          <IconLayers class="size-5" />
          <span class="text-[10px] leading-none font-medium">Layers</span>
        </button>

        <button
          type="button"
          data-test-id="mobile-tab-actions"
          aria-label="Actions"
          :aria-expanded="openSubBar === 'actions'"
          class="flex h-14 min-w-[58px] flex-1 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-none transition-colors select-none"
          :class="
            openSubBar === 'actions'
              ? 'bg-accent/15 text-primary'
              : 'bg-transparent text-muted active:bg-hover active:text-surface'
          "
          @click="toggleSubBar('actions')"
        >
          <IconMoreHorizontal class="size-5" />
          <span class="text-[10px] leading-none font-medium">More</span>
        </button>

        <button
          type="button"
          data-test-id="mobile-tab-code"
          aria-label="Code"
          :aria-expanded="isDrawerOpen && currentDrawerTab() === 'code'"
          class="flex h-14 min-w-[58px] flex-1 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-none transition-colors select-none"
          :class="
            isDrawerOpen && currentDrawerTab() === 'code'
              ? 'bg-accent/15 text-primary'
              : 'bg-transparent text-muted active:bg-hover active:text-surface'
          "
          @click="openDrawer('code')"
        >
          <IconCode class="size-5" />
          <span class="text-[10px] leading-none font-medium">Code</span>
        </button>

        <button
          type="button"
          data-test-id="mobile-tab-ai"
          aria-label="AI"
          :aria-expanded="isDrawerOpen && currentDrawerTab() === 'ai'"
          class="flex h-14 min-w-[58px] flex-1 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-none transition-colors select-none"
          :class="
            isDrawerOpen && currentDrawerTab() === 'ai'
              ? 'bg-accent/15 text-primary'
              : 'bg-transparent text-muted active:bg-hover active:text-surface'
          "
          @click="openDrawer('ai')"
        >
          <IconSparkles class="size-5" />
          <span class="text-[10px] leading-none font-medium">AI</span>
        </button>
      </nav>
    </div>
  </ToolbarRoot>
</template>
