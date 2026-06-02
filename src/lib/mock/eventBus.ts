// Tiny typed pub/sub event bus. In-memory only.

import type { Notification, TrayItem, AuditEvent, AgentId, AgentStatus } from '@/types/v2'

export interface EventPayloads {
  'notification-emitted': { notification: Notification }
  'agent-status-changed': { agentId: AgentId; oldStatus: AgentStatus; newStatus: AgentStatus }
  'compile-stage-advanced': { compileKey: string; stageIndex: number; label: string }
  'presence-updated': { userId: string; route: string }
  'reply-arrived': { replyId: string }
  'template-saved': { templateId: string }
  'audit-event-emitted': { event: AuditEvent }
  'tray-item-added': { item: TrayItem }
  'tray-item-updated': { id: string }
  'tray-item-completed': { id: string }
  'heartbeat-tick': { activeAgents: number }
  'command-palette-toggle': { open: boolean }
  'persona-picker-toggle': { open: boolean }
  'help-drawer-toggle': { open: boolean }
}

type EventName = keyof EventPayloads
type Handler<T> = (payload: T) => void

class EventBus {
  private map = new Map<string, Set<Handler<unknown>>>()

  on<K extends EventName>(event: K, handler: Handler<EventPayloads[K]>): () => void {
    let set = this.map.get(event)
    if (!set) {
      set = new Set()
      this.map.set(event, set)
    }
    set.add(handler as Handler<unknown>)
    return () => {
      set?.delete(handler as Handler<unknown>)
    }
  }

  emit<K extends EventName>(event: K, payload: EventPayloads[K]): void {
    const set = this.map.get(event)
    if (!set) return
    for (const h of Array.from(set)) {
      try {
        ;(h as Handler<EventPayloads[K]>)(payload)
      } catch (e) {
        console.warn(`[eventBus] handler for "${event}" threw`, e)
      }
    }
  }

  once<K extends EventName>(event: K, handler: Handler<EventPayloads[K]>): () => void {
    const unsub = this.on(event, (p) => {
      unsub()
      handler(p)
    })
    return unsub
  }

  clear(): void {
    this.map.clear()
  }
}

export const eventBus = new EventBus()

export const EVENTS = {
  NOTIFICATION_EMITTED: 'notification-emitted',
  AGENT_STATUS_CHANGED: 'agent-status-changed',
  COMPILE_STAGE_ADVANCED: 'compile-stage-advanced',
  PRESENCE_UPDATED: 'presence-updated',
  REPLY_ARRIVED: 'reply-arrived',
  TEMPLATE_SAVED: 'template-saved',
  AUDIT_EVENT_EMITTED: 'audit-event-emitted',
  TRAY_ITEM_ADDED: 'tray-item-added',
  TRAY_ITEM_UPDATED: 'tray-item-updated',
  TRAY_ITEM_COMPLETED: 'tray-item-completed',
  HEARTBEAT_TICK: 'heartbeat-tick',
  COMMAND_PALETTE_TOGGLE: 'command-palette-toggle',
  PERSONA_PICKER_TOGGLE: 'persona-picker-toggle',
  HELP_DRAWER_TOGGLE: 'help-drawer-toggle',
} as const
