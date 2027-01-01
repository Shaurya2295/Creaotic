import type { Component } from 'vue'
import IconAppWindow from '~icons/tabler/app-window'
import IconBlocks from '~icons/tabler/blocks'
import IconBookOpen from '~icons/tabler/book'
import IconChartColumn from '~icons/tabler/chart-column'
import IconClapperboard from '~icons/tabler/movie'
import IconCloudSun from '~icons/tabler/cloud-sun'
import IconCode from '~icons/tabler/code'
import IconComponent from '~icons/tabler/components'
import IconFileText from '~icons/tabler/file-text'
import IconImage from '~icons/tabler/photo'
import IconLanguages from '~icons/tabler/language'
import IconLayoutDashboard from '~icons/tabler/layout-dashboard'
import IconLightbulb from '~icons/tabler/bulb'
import IconMessageSquareText from '~icons/tabler/message-2'
import IconMoon from '~icons/tabler/moon'
import IconNetwork from '~icons/tabler/network'
import IconPalette from '~icons/tabler/palette'
import IconPenTool from '~icons/tabler/vector-bezier'
import IconPencilRuler from '~icons/tabler/pencil-ruler'
import IconPresentation from '~icons/tabler/presentation'
import IconScanSearch from '~icons/tabler/search'
import IconSend from '~icons/tabler/send'
import IconShapes from '~icons/tabler/box-shapes'
import IconSlidersHorizontal from '~icons/tabler/adjustments-horizontal'
import IconSmartphone from '~icons/tabler/device-mobile'
import IconSunMoon from '~icons/tabler/sun-moon'
import IconSwatchBook from '~icons/tabler/palette'
import IconTabletSmartphone from '~icons/tabler/devices-2'
import IconTags from '~icons/tabler/tags'
import IconUsers from '~icons/tabler/users'
import IconWorkflow from '~icons/tabler/topology-star-3'

import type { PromptSuggestionGroupId, PromptSuggestionId } from '@/app/ai/chat/suggestions/list'

/** The icon that stands for each example request. */
export const SUGGESTION_ICONS: Record<PromptSuggestionId, Component> = {
  landingPage: IconAppWindow,
  mobileApp: IconSmartphone,
  dashboard: IconLayoutDashboard,
  workingControls: IconSlidersHorizontal,
  themeModes: IconSunMoon,
  buttonVariants: IconComponent,
  logo: IconPenTool,
  motion: IconClapperboard,
  poster: IconImage,
  spec: IconFileText,
  iconSet: IconCloudSun,
  wireframes: IconPencilRuler,
  reviewPage: IconScanSearch,
  darkVersion: IconMoon,
  phoneVersion: IconTabletSmartphone,
  makeComponents: IconBlocks,
  writeCode: IconCode,
  translate: IconLanguages,
  renameLayers: IconTags,
  leaveComments: IconMessageSquareText,
  colorVariables: IconPalette,
  flowchart: IconWorkflow,
  brainstorm: IconLightbulb,
  retrospective: IconUsers,
  siteMap: IconNetwork,
  pitchDeck: IconPresentation,
  lesson: IconBookOpen,
  quarterlyReport: IconChartColumn
}

/** The icon on each group's chip. */
export const SUGGESTION_GROUP_ICONS: Record<PromptSuggestionGroupId, Component> = {
  screens: IconAppWindow,
  components: IconComponent,
  graphics: IconShapes,
  planning: IconPencilRuler,
  review: IconScanSearch,
  adapt: IconSwatchBook,
  handoff: IconSend
}
