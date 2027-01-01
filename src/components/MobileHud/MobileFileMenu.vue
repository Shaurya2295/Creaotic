<script setup lang="ts">
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuTrigger
} from 'reka-ui'

import { useMessages } from '@open-pencil/vue/i18n'

import HudButton from '@/components/mobile-hud/HudButton.vue'
import { useMobileHudContext } from '@/components/MobileHud/context'
import AppDropdownMenuRoot from '@/components/ui/menu/AppDropdownMenuRoot.vue'
import { menuItem } from '@/components/ui/menu/menu'
import MenuScrollArea from '@/components/ui/menu/MenuScrollArea.vue'

const menuMessages = useMessages('menu')
const hud = useMobileHudContext()
const itemCls = menuItem({
  justify: 'start',
  class:
    'w-full gap-3 rounded-xl border-none bg-transparent px-3.5 py-3 text-sm font-medium active:bg-hover'
})
</script>

<template>
  <AppDropdownMenuRoot>
    <DropdownMenuTrigger as-child>
      <HudButton icon-only data-test-id="mobile-file-menu" :label="menuMessages.file">
        <icon-lucide-menu class="size-5" />
      </HudButton>
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent
        :side-offset="10"
        side="bottom"
        align="end"
        class="z-50 w-56 rounded-2xl border border-border/80 bg-panel p-2"
      >
        <MenuScrollArea>
          <DropdownMenuItem
            v-for="item in hud.menuItems"
            :key="item.label"
            :class="itemCls"
            @click="item.action()"
          >
            <component :is="item.icon" class="size-[18px] text-muted" />
            <span>{{ item.label }}</span>
          </DropdownMenuItem>
        </MenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </AppDropdownMenuRoot>
</template>
