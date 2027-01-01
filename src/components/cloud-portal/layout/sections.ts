import type { Component } from 'vue'
import IconBell from '~icons/tabler/bell'
import IconCreditCard from '~icons/tabler/credit-card'
import IconFileText from '~icons/tabler/file-text'
import IconFlag from '~icons/tabler/flag'
import IconGauge from '~icons/tabler/gauge'
import IconHistory from '~icons/tabler/history'
import IconKeyRound from '~icons/tabler/key'
import IconMail from '~icons/tabler/mail'
import IconMonitorSmartphone from '~icons/tabler/devices'
import IconPlug from '~icons/tabler/plug'
import IconShieldCheck from '~icons/tabler/shield-check'
import IconUserPlus from '~icons/tabler/user-plus'
import IconUserRound from '~icons/tabler/user'
import IconUsers from '~icons/tabler/users'

/** The icon beside each console section in the side list. */
export const PORTAL_SECTION_ICONS = {
  profile: IconUserRound,
  plan: IconCreditCard,
  notifications: IconBell,
  security: IconShieldCheck,
  sessions: IconMonitorSmartphone,
  tokens: IconKeyRound,
  apps: IconPlug,
  overview: IconGauge,
  requests: IconUserPlus,
  reports: IconFlag,
  documents: IconFileText,
  people: IconUsers,
  email: IconMail,
  activity: IconHistory
} satisfies Record<string, Component>
