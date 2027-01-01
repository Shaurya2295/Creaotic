<script setup lang="ts">
import { useMobileHudContext } from '@/components/MobileHud/context'
import { feedbackTransition } from '@/theme/motion/styles'

const hud = useMobileHudContext()
</script>

<template>
  <Transition v-bind="feedbackTransition">
    <div
      v-if="hud.actionToast"
      :key="hud.actionToast"
      class="flex h-9 items-center rounded-full border border-border/80 bg-panel/90 px-4 backdrop-blur-xl"
    >
      <span class="text-xs font-medium whitespace-nowrap text-surface">{{ hud.actionToast }}</span>
    </div>
  </Transition>
</template>
