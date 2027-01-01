<script setup lang="ts">
import type { AgentModeKind } from '@/app/ai/agents/acp/modes'

/** The icon of a kind of agent mode; a mode of no known kind shows the plain shield. */
const { kind } = defineProps<{ kind: AgentModeKind | null }>()
</script>

<template>
  <icon-tabler-file-pencil v-if="kind === 'edits'" aria-hidden="true" />
  <icon-tabler-list-check v-else-if="kind === 'plan'" aria-hidden="true" />
  <icon-tabler-eye v-else-if="kind === 'reads'" aria-hidden="true" />
  <icon-tabler-shield-exclamation v-else-if="kind === 'never-asks'" aria-hidden="true" />
  <icon-tabler-shield v-else aria-hidden="true" />
</template>
