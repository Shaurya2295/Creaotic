export default {
  slots: {
    base: 'border border-border/80 bg-panel/90 text-surface backdrop-blur-xl transition-colors active:bg-hover',
    icon: 'size-[18px] shrink-0'
  },
  variants: { iconOnly: { true: { base: 'size-10 p-0' }, false: { base: 'h-10 px-4 text-sm' } } }
} as const
