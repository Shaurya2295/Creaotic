import { computed } from 'vue'
import IconArrowDownToLine from '~icons/tabler/arrow-bar-to-down'
import IconArrowUpToLine from '~icons/tabler/arrow-bar-to-up'
import IconClipboard from '~icons/tabler/clipboard'
import IconCopy from '~icons/tabler/copy'
import IconCopyPlus from '~icons/tabler/copy-plus'
import IconGroup from '~icons/tabler/shape-2'
import IconLock from '~icons/tabler/lock'
import IconScissors from '~icons/tabler/scissors'
import IconTrash2 from '~icons/tabler/trash'
import IconUngroup from '~icons/tabler/deselect'

import { useEditorCommands } from '@open-pencil/vue/editor/commands'
import { useMessages } from '@open-pencil/vue/i18n'

import { useEditorStore } from '@/app/editor/active-store'
import type { ToolbarActionItem } from '@/components/toolbar/types'

/** The phone toolbar's edit and arrange pages: clipboard, duplicate, delete, order, group, lock. */
export function useToolbarActions() {
  const store = useEditorStore()
  const { getCommand } = useEditorCommands()
  const menu = useMessages('menu')
  const editActions = computed<ToolbarActionItem[]>(() => [
    { icon: IconCopy, label: menu.value.copy, action: () => void store.mobileCopy() },
    { icon: IconClipboard, label: menu.value.paste, action: () => void store.mobilePaste() },
    { icon: IconScissors, label: menu.value.cut, action: () => void store.mobileCut() },
    {
      icon: IconCopyPlus,
      label: getCommand('selection.duplicate').label,
      action: () => getCommand('selection.duplicate').run()
    },
    {
      icon: IconTrash2,
      label: getCommand('selection.delete').label,
      action: () => getCommand('selection.delete').run()
    }
  ])

  const arrangeActions = computed<ToolbarActionItem[]>(() => [
    {
      icon: IconArrowUpToLine,
      label: menu.value.front,
      action: () => getCommand('selection.bringToFront').run()
    },
    {
      icon: IconArrowDownToLine,
      label: menu.value.back,
      action: () => getCommand('selection.sendToBack').run()
    },
    {
      icon: IconGroup,
      label: getCommand('selection.group').label,
      action: () => getCommand('selection.group').run()
    },
    {
      icon: IconUngroup,
      label: getCommand('selection.ungroup').label,
      action: () => getCommand('selection.ungroup').run()
    },
    {
      icon: IconLock,
      label: menu.value.lock,
      action: () => getCommand('selection.toggleLock').run()
    }
  ])

  return { editActions, arrangeActions }
}
