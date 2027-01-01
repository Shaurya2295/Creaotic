<script setup lang="ts">
import type { ComponentPropertyType } from '@open-pencil/scene-graph'
const { kind } = defineProps<{ kind: ComponentPropertyType }>()
</script>
<template>
  <icon-tabler-eye
    v-if="kind === 'BOOLEAN'"
    class="size-3.5 shrink-0 text-muted"
    aria-hidden="true"
  />
  <icon-tabler-diamond
    v-else-if="kind === 'VARIANT'"
    class="size-3.5 shrink-0 text-muted"
    aria-hidden="true"
  />
  <icon-tabler-typography
    v-else-if="kind === 'TEXT'"
    class="size-3.5 shrink-0 text-muted"
    aria-hidden="true"
  />
  <icon-tabler-components v-else class="size-3.5 shrink-0 text-muted" aria-hidden="true" />
</template>
