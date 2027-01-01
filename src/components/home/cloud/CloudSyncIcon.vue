<script setup lang="ts">
import { computed } from 'vue'

import { useMessages } from '@open-pencil/vue/i18n'

import Tip from '@/components/ui/overlay/Tip.vue'

import type { CloudSyncState } from './types'

/** A Cloud document's sync state as one small icon, explained on hover; nothing when synced. */
const { state } = defineProps<{ state: CloudSyncState }>()

const t = useMessages('cloud/editor')
const label = computed(
  () =>
    ({
      synced: t.value.syncSynced,
      uploading: t.value.syncUploading,
      pending: t.value.syncPending,
      offline: t.value.syncOffline,
      conflict: t.value.syncConflict,
      error: t.value.syncError,
      trashed: t.value.syncTrashed
    })[state]
)
</script>

<template>
  <Tip v-if="state !== 'synced'" :label="label">
    <span role="img" :aria-label="label" class="inline-flex" :data-sync="state">
      <icon-tabler-loader-2
        v-if="state === 'uploading'"
        class="size-3 animate-spin motion-reduce:animate-none"
      />
      <icon-tabler-cloud-upload v-else-if="state === 'pending'" class="size-3" />
      <icon-tabler-cloud-off v-else-if="state === 'offline'" class="size-3" />
      <icon-tabler-git-compare
        v-else-if="state === 'conflict'"
        class="size-3 text-warning"
      />
      <icon-tabler-trash v-else-if="state === 'trashed'" class="size-3 text-error" />
      <icon-tabler-alert-circle v-else class="size-3 text-error" />
    </span>
  </Tip>
</template>
