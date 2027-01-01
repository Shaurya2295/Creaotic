<script setup lang="ts">
/** A campaign's icon by its kind: a heart for a donation ask, a cloud for Cloud, else neutral. */
const { kind } = defineProps<{ kind?: string }>()
</script>

<template>
  <icon-tabler-heart v-if="kind === 'donation'" data-kind="donation" aria-hidden="true" />
  <icon-tabler-cloud v-else-if="kind === 'cloud'" data-kind="cloud" aria-hidden="true" />
  <icon-tabler-sparkles v-else aria-hidden="true" />
</template>
