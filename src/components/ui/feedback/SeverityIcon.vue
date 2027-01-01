<script setup lang="ts">
import type { DesignIssueSeverity } from '@open-pencil/core/canvas'

import { severityIcon } from './severity'

const { severity, class: className } = defineProps<{
  severity: DesignIssueSeverity
  class?: string
}>()
</script>

<template>
  <icon-tabler-alert-circle
    v-if="severity === 'error'"
    aria-hidden="true"
    :class="severityIcon({ severity, class: className })"
  />
  <icon-tabler-alert-triangle
    v-else-if="severity === 'warning'"
    aria-hidden="true"
    :class="severityIcon({ severity, class: className })"
  />
  <icon-tabler-bulb
    v-else
    aria-hidden="true"
    :class="severityIcon({ severity, class: className })"
  />
</template>
