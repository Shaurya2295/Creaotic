<script setup lang="ts">
import { useMobileHudContext } from '@/components/MobileHud/context'
import { feedbackTransition } from '@/theme/motion/styles'

const hud = useMobileHudContext()

function togglePanSelect() {
  const next = hud.store.state.activeTool === 'HAND' ? 'SELECT' : 'HAND'
  hud.store.setTool(next)
}
</script>

<template>
  <button
    type="button"
    data-test-id="mobile-active-tool-badge"
    :aria-label="hud.store.state.activeTool === 'HAND' ? 'Switch to select' : 'Switch to pan'"
    class="flex size-10 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-panel/90 backdrop-blur-xl transition-colors active:bg-hover"
    @click="togglePanSelect"
  >
    <Transition mode="out-in" v-bind="feedbackTransition">
      <component
        :is="hud.activeToolIcon"
        :key="hud.store.state.activeTool"
        class="size-[18px] text-primary"
      />
    </Transition>
  </button>
</template>
