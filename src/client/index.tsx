import { createElement, useSyncExternalStore, type ReactElement } from 'react'
import type { Context } from '@deepseek-ai/cordis'
import { SRE_LOOP_CSS } from './styles.js'
import { VirtualOpsTeamSection } from './VirtualOpsTeamSection.js'
import { en, NS, zh, type SreLocaleKey } from './locales.js'

export * from './VirtualOpsTeamSection.js'
export * from './transport.js'
export * from './styles.js'
export * from '../types.js'

interface LayoutServiceLike {
  selectPanel(panelId: string | null): void
}

interface UiWorkspaceServiceLike {
  startSession?(workspaceId?: string): void
}

interface ScopedContextLike {
  readonly layout?: LayoutServiceLike
  readonly uiWorkspace?: UiWorkspaceServiceLike
  effect(fn: () => (() => void) | void, label?: string): void
}

interface ClientContextLike {
  locale?: {
    register(ns: string, locale: string, dictionary: Record<string, string>): () => void
    bind(ns: string): (key: string) => string
    subscribe(listener: () => void): () => void
    getSnapshot(): { active: string }
  }
  slots: {
    inject(slotName: string, factory: () => () => void): () => void
    register(
      options: Record<string, unknown>,
      component: (props: Record<string, unknown>) => ReactElement | null,
    ): () => void
  }
  inject?(deps: string[], callback: (ctx: ScopedContextLike) => void): void
  effect(fn: () => (() => void) | void, label?: string): void
}

export const inject = ['slots', 'locale']

export function apply(ctx: Context): void {
  const client = ctx as unknown as ClientContextLike
  if (!client.slots || !client.locale) return
  const locale = client.locale
  client.effect(() => locale.register(NS, 'en', en), 'dsh-sre-agent-loop: English copy')
  client.effect(() => locale.register(NS, 'zh', zh), 'dsh-sre-agent-loop: Chinese copy')

  const LocalizedSection = (): ReactElement => {
    useSyncExternalStore(
      (listener) => locale.subscribe(listener),
      () => locale.getSnapshot().active,
      () => locale.getSnapshot().active,
    )
    const bound = locale.bind(NS)
    const t = (key: SreLocaleKey, values?: Record<string, string | number>): string => {
      let value = bound(key)
      for (const [name, replacement] of Object.entries(values ?? {})) value = value.replaceAll(`{${name}}`, String(replacement))
      return value
    }
    return createElement(VirtualOpsTeamSection, {
      t,
      onStartLoop: handleStartLoop,
      onOpenWorkbench: handleOpenWorkbench,
    })
  }

  let layoutRef: LayoutServiceLike | undefined
  let workspaceRef: UiWorkspaceServiceLike | undefined

  if (typeof document !== 'undefined') {
    client.effect(() => {
      const styleEl = document.createElement('style')
      styleEl.dataset.plugin = '@ai-workspace-lab/dsh-sre-agent-loop'
      styleEl.textContent = SRE_LOOP_CSS
      document.head.appendChild(styleEl)
      return () => {
        styleEl.remove()
      }
    }, 'dsh-sre-agent-loop: stylesheet')
  }

  if (typeof client.inject === 'function') {
    client.inject(['layout'], (layoutCtx) => {
      const layout = layoutCtx.layout
      layoutRef = layout
      layoutCtx.effect(() => () => {
        if (layoutRef === layout) layoutRef = undefined
      }, 'dsh-sre-agent-loop: layout')
    })

    client.inject(['uiWorkspace'], (wsCtx) => {
      const workspace = wsCtx.uiWorkspace
      workspaceRef = workspace
      wsCtx.effect(() => () => {
        if (workspaceRef === workspace) workspaceRef = undefined
      }, 'dsh-sre-agent-loop: uiWorkspace')
    })
  }

  const handleStartLoop = (): void => {
    workspaceRef?.startSession?.()
    if (!layoutRef) return
    try {
      layoutRef.selectPanel(null)
    } catch {
      // Layout panel might not be active during teardown.
    }
  }

  const handleOpenWorkbench = (): void => {
    if (!layoutRef) return
    try {
      layoutRef.selectPanel('workbench-analytics')
    } catch {
      try {
        layoutRef.selectPanel('task-board')
      } catch {
        // Neither workbench-analytics nor task-board panel is registered.
      }
    }
  }

  client.slots.inject('bot-team.sections', () =>
    client.slots.register(
      {
        name: 'bot-team.sections',
        id: 'sre-virtual-ops-team',
        order: 10,
      },
      LocalizedSection,
    ),
  )
}
