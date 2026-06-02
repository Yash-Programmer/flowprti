import type { Integration } from '@/types/v2'

const minsAgo = (m: number) => new Date(Date.now() - m * 60 * 1000).toISOString()

export const INTEGRATIONS: Integration[] = [
  // CRM
  { id: 'i-hubspot', provider: 'hubspot', label: 'HubSpot', category: 'crm', connected: true, lastSyncAt: minsAgo(4), metricsLine: '11 campaigns · 142 contacts' },
  { id: 'i-salesforce', provider: 'salesforce', label: 'Salesforce', category: 'crm', connected: false },
  { id: 'i-pipedrive', provider: 'pipedrive', label: 'Pipedrive', category: 'crm', connected: false },
  { id: 'i-attio', provider: 'attio', label: 'Attio', category: 'crm', connected: true, lastSyncAt: minsAgo(28), metricsLine: '4 campaigns · 86 contacts' },
  { id: 'i-folk', provider: 'folk', label: 'Folk', category: 'crm', connected: false },

  // Calendar
  { id: 'i-cal', provider: 'cal.com', label: 'Cal.com', category: 'calendar', connected: true, lastSyncAt: minsAgo(14), metricsLine: '12 meetings booked' },
  { id: 'i-calendly', provider: 'calendly', label: 'Calendly', category: 'calendar', connected: false },
  { id: 'i-gcal', provider: 'google-calendar', label: 'Google Calendar', category: 'calendar', connected: false },
  { id: 'i-ms365', provider: 'microsoft-365', label: 'Microsoft 365', category: 'calendar', connected: false },

  // Email
  { id: 'i-gmail', provider: 'gmail', label: 'Gmail', category: 'email', connected: true, lastSyncAt: minsAgo(2), metricsLine: 'studio31.in · 94/100 reputation' },
  { id: 'i-outlook', provider: 'outlook', label: 'Outlook', category: 'email', connected: false },
  { id: 'i-sendgrid', provider: 'sendgrid', label: 'SendGrid', category: 'email', connected: false },
  { id: 'i-postmark', provider: 'postmark', label: 'Postmark', category: 'email', connected: false },
  { id: 'i-smtp', provider: 'custom-smtp', label: 'Custom SMTP', category: 'email', connected: false },
]
