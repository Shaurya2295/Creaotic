import type { Component } from 'vue'
import IconCodeComponent from '~icons/tabler/braces'
import IconCircle from '~icons/tabler/circle'
import IconColumns from '~icons/tabler/columns-3'
import IconComponentSet from '~icons/tabler/components'
import IconComponent from '~icons/tabler/diamond'
import IconSpec from '~icons/tabler/file-text'
import IconAnimation from '~icons/tabler/movie'
import IconFrame from '~icons/tabler/frame'
import IconWebPage from '~icons/tabler/globe'
import IconGrid from '~icons/tabler/grid-3x3'
import IconGroup from '~icons/tabler/shape-2'
import IconHand from '~icons/tabler/hand-grab'
import IconImage from '~icons/tabler/photo'
import IconSection from '~icons/tabler/layout-grid'
import IconMessageCircle from '~icons/tabler/message-circle'
import IconMinus from '~icons/tabler/minus'
import IconMousePointer from '~icons/tabler/pointer'
import IconPenTool from '~icons/tabler/vector-bezier'
import IconPencil from '~icons/tabler/pencil'
import IconPipette from '~icons/tabler/color-picker'
import IconRows from '~icons/tabler/layout-rows'
import IconScaling from '~icons/tabler/maximize'
import IconShapes from '~icons/tabler/box-shapes'
import IconSmile from '~icons/tabler/mood-smile'
import IconSpline from '~icons/tabler/vector-spline'
import IconSquare from '~icons/tabler/square'
import IconSlot from '~icons/tabler/square-dashed'
import IconMask from '~icons/tabler/layers-intersect'
import IconStar from '~icons/tabler/star'
import IconStickyNote from '~icons/tabler/note'
import IconTriangle from '~icons/tabler/triangle'
import IconType from '~icons/tabler/typography'
import IconZoomIn from '~icons/tabler/zoom-in'

import type { Tool } from '@open-pencil/core'
import type { SceneNode } from '@open-pencil/scene-graph'
import type { ShapeWithTextType } from '@open-pencil/scene-graph/shape-with-text'
import { layerRole, type LayerOutline, type LayerRole } from '@open-pencil/vue/primitives/LayerTree'

import { outlineIcon } from './outlines'
import { SHAPE_KIND_ICONS } from './shapes'

export const toolIcons: Record<Tool, Component> = {
  SELECT: IconMousePointer,
  FRAME: IconFrame,
  SECTION: IconSection,
  RECTANGLE: IconSquare,
  ELLIPSE: IconCircle,
  LINE: IconMinus,
  POLYGON: IconTriangle,
  STAR: IconStar,
  PEN: IconPenTool,
  PENCIL: IconPencil,
  TEXT: IconType,
  STICKY: IconStickyNote,
  SPEC: IconSpec,
  SHAPE_WITH_TEXT: IconShapes,
  CONNECTOR: IconSpline,
  HAND: IconHand,
  COMMENT: IconMessageCircle,
  EYEDROPPER: IconPipette,
  SCALE: IconScaling,
  ZOOM: IconZoomIn
}

export const NODE_ICONS: Partial<Record<string, typeof IconSquare>> = {
  SECTION: IconSection,
  ELLIPSE: IconCircle,
  FRAME: IconFrame,
  GROUP: IconGroup,
  COMPONENT: IconComponent,
  COMPONENT_SET: IconComponentSet,
  INSTANCE: IconComponent,
  LINE: IconMinus,
  TEXT: IconType,
  VECTOR: IconPenTool,
  RECTANGLE: IconSquare,
  STICKY: IconStickyNote,
  SPEC: IconSpec,
  COMPONENT_RENDER: IconCodeComponent,
  CONNECTOR: IconSpline
}

export const AUTO_LAYOUT_ICONS: Partial<Record<string, typeof IconSquare>> = {
  VERTICAL: IconRows,
  HORIZONTAL: IconColumns,
  GRID: IconGrid
}

export const COMPONENT_TYPES = new Set(['COMPONENT', 'COMPONENT_SET', 'INSTANCE'])

export { IconFrame, IconSquare }

/**
 * The glyph for a layer: its kind, or its role as a slot, icon, or web page frame. A component
 * keeps its own glyph, a shape with text shows its kind, a layer that masks shows the mask glyph,
 * and a layer row's shape or vector shows its own outline, or the image glyph when it shows an
 * image, as in Figma.
 */
export function nodeIcon(node: {
  type: string
  layoutMode: string
  role?: LayerRole
  shapeWithTextType?: ShapeWithTextType
  outline?: LayerOutline
  image?: boolean
  mask?: boolean
}) {
  if (node.role === 'slot') return IconSlot
  // Figma marks any masking layer, frames and text too, but marks images on shapes only.
  if (node.mask) return IconMask
  if (node.type === 'SHAPE_WITH_TEXT' && node.shapeWithTextType) {
    return SHAPE_KIND_ICONS[node.shapeWithTextType]
  }
  if (node.outline) {
    if (node.image) return IconImage
    const icon = outlineIcon(node.outline)
    if (icon) return icon
  }
  if (node.role === 'icon' && node.type === 'FRAME') return IconSmile
  if (node.role === 'web-page' && node.type === 'FRAME') return IconWebPage
  if (node.role === 'lottie' && node.type === 'FRAME') return IconAnimation
  if (node.type === 'FRAME' && node.layoutMode !== 'NONE')
    return AUTO_LAYOUT_ICONS[node.layoutMode] ?? IconFrame
  return NODE_ICONS[node.type] ?? IconSquare
}

/** `nodeIcon` for a scene node, which carries its role in its data. */
export function sceneNodeIcon(node: SceneNode) {
  return nodeIcon({
    ...node,
    role: layerRole(node)
  })
}
