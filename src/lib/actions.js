export const ACTION_REGISTRY = {
  send_email: {
    id: 'send_email',
    category: 'action',
    label: 'Send Email',
    description: 'Send an email to one or more recipients',
    defaultConfig: { to: '', subject: '', body: '' },
    summary: cfg => cfg.to?.trim() ? `to: ${cfg.to.trim()}` : null,
    fields: [
      { key: 'to',      label: 'To',      type: 'email',    placeholder: 'user@example.com',    required: true  },
      { key: 'subject', label: 'Subject', type: 'text',     placeholder: 'Your subject line',   required: true  },
      { key: 'body',    label: 'Message', type: 'textarea', placeholder: 'Write your message…', required: false },
    ],
  },
  send_slack: {
    id: 'send_slack',
    category: 'action',
    label: 'Send Slack Message',
    description: 'Post a message to a Slack channel',
    defaultConfig: { channel: '', message: '' },
    summary: cfg => cfg.channel?.trim() || null,
    fields: [
      { key: 'channel', label: 'Channel', type: 'text',     placeholder: '#general',      required: true },
      { key: 'message', label: 'Message', type: 'textarea', placeholder: 'Your message…', required: true },
    ],
  },
  create_record: {
    id: 'create_record',
    category: 'action',
    label: 'Create Record',
    description: 'Add a new row to a database table',
    defaultConfig: { table: '', data: [] },
    summary: cfg => cfg.table?.trim() || null,
    fields: [
      { key: 'table', label: 'Table',  type: 'text',    placeholder: 'users', required: true },
      { key: 'data',  label: 'Fields', type: 'kvpairs',                       required: true },
    ],
  },
  update_record: {
    id: 'update_record',
    category: 'action',
    label: 'Update Record',
    description: 'Modify an existing row in a database table',
    defaultConfig: { table: '', id: '', data: [] },
    summary: cfg => cfg.table?.trim() || null,
    fields: [
      { key: 'table', label: 'Table',            type: 'text',    placeholder: 'users',      required: true },
      { key: 'id',    label: 'Record ID',        type: 'text',    placeholder: 'rec_abc123', required: true },
      { key: 'data',  label: 'Fields to update', type: 'kvpairs',                            required: true },
    ],
  },
  delete_record: {
    id: 'delete_record',
    category: 'action',
    label: 'Delete Record',
    description: 'Remove a record from a database table',
    defaultConfig: { table: '', id: '' },
    summary: cfg => cfg.table?.trim() ? `${cfg.table.trim()} · ${cfg.id || '?'}` : null,
    fields: [
      { key: 'table', label: 'Table',     type: 'text', placeholder: 'users',      required: true },
      { key: 'id',    label: 'Record ID', type: 'text', placeholder: 'rec_abc123', required: true },
    ],
  },
  call_webhook: {
    id: 'call_webhook',
    category: 'action',
    label: 'Call Webhook',
    description: 'Send an HTTP request to any URL',
    defaultConfig: { url: '', method: 'POST', body: '' },
    summary: cfg => cfg.url?.trim() ? `${cfg.method} ${cfg.url.trim()}` : null,
    fields: [
      { key: 'url',    label: 'URL',          type: 'url',      placeholder: 'https://api.example.com/hook', required: true  },
      { key: 'method', label: 'Method',       type: 'select',   options: ['POST', 'GET', 'PUT', 'DELETE'],   required: true  },
      { key: 'body',   label: 'Request Body', type: 'textarea', placeholder: '{"key": "value"}',             required: false },
    ],
  },

  condition: {
    id: 'condition',
    category: 'logic',
    label: 'Condition',
    description: 'Continue only if a condition is met',
    defaultConfig: { field: '', operator: 'equals', value: '' },
    summary: cfg => {
      if (!cfg.field?.trim()) return null
      if (['is empty', 'is not empty'].includes(cfg.operator)) return `${cfg.field} ${cfg.operator}`
      return cfg.value?.trim() ? `${cfg.field} ${cfg.operator} ${cfg.value}` : cfg.field
    },
    fields: [
      { key: 'field',    label: 'Field',    type: 'text',   placeholder: 'email',               required: true  },
      { key: 'operator', label: 'Operator', type: 'select', options: ['equals', 'not equals', 'contains', 'is empty', 'is not empty'], required: true },
      { key: 'value',    label: 'Value',    type: 'text',   placeholder: 'Enter value…',        required: true,  visibleWhen: cfg => !['is empty', 'is not empty'].includes(cfg.operator) },
    ],
  },
}

export const CATEGORIES = {
  action: 'Actions',
  logic:  'Logic',
}
