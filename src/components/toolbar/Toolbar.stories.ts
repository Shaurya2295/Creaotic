import { ToolbarRoot } from 'reka-ui'
import { ref } from 'vue'
import IconMousePointer from '~icons/tabler/pointer'
import IconSquare from '~icons/tabler/square'
import IconType from '~icons/tabler/typography'

import preview from '#storybook/preview'

import ToolButton from './ToolButton.vue'

const meta = preview.meta({
  title: 'App/Editor/Toolbar',
  render: () => ({
    components: { ToolbarRoot, ToolButton },
    setup: () => ({
      selected: ref('move'),
      tools: [
        { value: 'move', label: 'Move', icon: IconMousePointer },
        { value: 'rectangle', label: 'Rectangle', icon: IconSquare },
        { value: 'text', label: 'Text', icon: IconType }
      ]
    }),
    template: `<ToolbarRoot aria-label="Design tools" class="flex w-fit gap-0.5 rounded-xl bg-panel p-1">
      <ToolButton v-for="tool in tools" :key="tool.value" :label="tool.label" :icon="tool.icon" :active="selected === tool.value" @click="selected = tool.value" />
    </ToolbarRoot>`
  })
})
export const Default = meta.story()
