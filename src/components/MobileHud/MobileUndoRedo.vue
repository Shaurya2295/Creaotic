<script setup lang="ts">
import { useMessages } from '@open-pencil/vue/i18n'

import { useMobileHudContext } from '@/components/MobileHud/context'

const commands = useMessages('commands')
const hud = useMobileHudContext()
</script>

<template>
  <div
    role="group"
    :aria-label="`${commands.undo} / ${commands.redo}`"
    class="flex h-10 items-center overflow-hidden rounded-full border border-border/80 bg-panel/90 backdrop-blur-xl"
  >
    <button
      type="button"
      data-test-id="mobile-undo"
      :aria-label="commands.undo"
      class="flex size-10 cursor-pointer items-center justify-center border-none bg-transparent text-surface transition-colors active:bg-hover"
      @click="hud.undo"
    >
      <icon-lucide-undo-2 class="size-[18px]" />
    </button>
    <span class="h-5 w-px shrink-0 bg-border/70" aria-hidden="true" />
    <button
      type="button"
      data-test-id="mobile-redo"
      :aria-label="commands.redo"
      class="flex size-10 cursor-pointer items-center justify-center border-none bg-transparent text-surface transition-colors active:bg-hover"
      @click="hud.redo"
    >
      <icon-lucide-redo-2 class="size-[18px]" />
    </button>
  </div>
</template>
