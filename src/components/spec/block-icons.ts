import type { Component } from 'vue'
import IconCodeXML from '~icons/tabler/code'
import IconComponent from '~icons/tabler/diamond'
import IconHeading1 from '~icons/tabler/h-1'
import IconHeading2 from '~icons/tabler/h-2'
import IconHeading3 from '~icons/tabler/h-3'
import IconList from '~icons/tabler/list'
import IconListOrdered from '~icons/tabler/list-numbers'
import IconListTodo from '~icons/tabler/checklist'
import IconMinus from '~icons/tabler/minus'
import IconPilcrow from '~icons/tabler/pilcrow'
import IconTable from '~icons/tabler/table'
import IconTextQuote from '~icons/tabler/blockquote'
import IconVariable from '~icons/tabler/variable'

import type { SpecInsertKind } from '@open-pencil/vue/canvas/text-edit'

/** The glyph each kind of spec block shows beside its name, in the Block field and the `/` menu. */
export const SPEC_BLOCK_ICONS: Record<SpecInsertKind, Component> = {
  paragraph: IconPilcrow,
  heading1: IconHeading1,
  heading2: IconHeading2,
  heading3: IconHeading3,
  bulleted: IconList,
  numbered: IconListOrdered,
  todo: IconListTodo,
  quote: IconTextQuote,
  code: IconCodeXML,
  rule: IconMinus,
  instance: IconComponent,
  tokens: IconTable,
  token: IconVariable
}
