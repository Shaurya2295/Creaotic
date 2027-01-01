import { computed, type Component } from 'vue'
import IconCircleDot from '~icons/tabler/circle-dot'
import IconDownload from '~icons/tabler/download'
import downloadSVG from '~icons/tabler/download?raw'
import IconEllipsis from '~icons/tabler/dots'
import ellipsisSVG from '~icons/tabler/dots?raw'
import pauseSVG from '~icons/tabler/pause?raw'
import IconPlay from '~icons/tabler/play'
import playSVG from '~icons/tabler/play?raw'
import IconRotateCcw from '~icons/tabler/rotate-2'
import rotateCcwSVG from '~icons/tabler/rotate-2?raw'
import IconRuler from '~icons/tabler/ruler-measure'
import IconSparkles from '~icons/tabler/sparkles'
import sparklesSVG from '~icons/tabler/sparkles?raw'
import IconSquare from '~icons/tabler/square'
import squareSVG from '~icons/tabler/square?raw'
import IconType from '~icons/tabler/typography'

import type { TitleButton, TitleIcons } from '@open-pencil/core/canvas'
import { useMessages } from '@open-pencil/vue/i18n'

import type { FrameHeaderEntry } from '@/app/editor/frame-header/layout'

type LabelledButton = Exclude<TitleButton, 'motion'>

/** Names for everything the header can show; Pause and Play motion depend on the frame. */
export function useFrameHeaderLabels() {
  const editor = useMessages('editor')
  return computed<Record<FrameHeaderEntry | LabelledButton, string>>(() => ({
    name: editor.value.frameName,
    status: editor.value.frameStatus,
    size: editor.value.frameSize,
    play: editor.value.playFrame,
    reset: editor.value.restartFrame,
    stop: editor.value.stopFrame,
    export: editor.value.exportFrame,
    chat: editor.value.addFrameToChat,
    more: editor.value.moreFrameActions
  }))
}

export const frameHeaderIcons: Readonly<Record<FrameHeaderEntry | LabelledButton, Component>> = {
  name: IconType,
  status: IconCircleDot,
  size: IconRuler,
  play: IconPlay,
  reset: IconRotateCcw,
  stop: IconSquare,
  export: IconDownload,
  chat: IconSparkles,
  more: IconEllipsis
}

/** What the canvas draws on each title button: the same Lucide icons, Sparkles marking AI. */
export const frameTitleIcons: TitleIcons = {
  play: playSVG,
  stop: squareSVG,
  motion: pauseSVG,
  reset: rotateCcwSVG,
  export: downloadSVG,
  chat: sparklesSVG,
  more: ellipsisSVG
}
