import { motionStyles } from '@/theme/motion/styles'

/** The mobile HUD's room pill: the room's state, the people in it, and the list it opens. */
export default {
  slots: {
    trigger: 'h-10 ps-3.5 pe-2',
    summary: 'flex items-center gap-2',
    dot: [
      'block size-2 shrink-0 rounded-full bg-muted',
      'data-[status=live]:bg-success data-[status=unreachable]:bg-warning',
      'data-[status=connecting]:animate-pulse data-[status=looking]:animate-pulse data-[status=receiving]:animate-pulse motion-reduce:animate-none'
    ],
    content: [
      'z-50 w-64 rounded-2xl border border-border/80 bg-panel p-4',
      motionStyles.floating
    ]
  }
} as const
