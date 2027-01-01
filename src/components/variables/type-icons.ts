import type { Component } from 'vue'
import IconClock from '~icons/tabler/clock'
import IconHash from '~icons/tabler/hash'
import IconPalette from '~icons/tabler/palette'
import IconSpline from '~icons/tabler/vector-spline'
import IconToggleLeft from '~icons/tabler/toggle-left'
import IconType from '~icons/tabler/typography'

import type { VariableType } from '@open-pencil/scene-graph'

/** One icon per variable type, shared by the add menu, the list rows, and the type filter. */
export const VARIABLE_TYPE_ICONS: Record<VariableType, Component> = {
  COLOR: IconPalette,
  FLOAT: IconHash,
  STRING: IconType,
  BOOLEAN: IconToggleLeft,
  EASING: IconSpline,
  TIMING: IconClock
}
