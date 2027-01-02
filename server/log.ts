/** Structured operational logs. Never pass conversation text or credentials here. */
export interface LogFields {
  event: string;
  requestId: string;
  feature: string;
  status?: number;
  code?: string;
  detail?: string;
  model?: string;
  attempt?: number;
  latencyMs?: number;
  promptTokens?: number;
  completionTokens?: number;
  droppedItems?: number;
}

export function log(level: 'info' | 'warn' | 'error', fields: LogFields): void {
  if (process.env.NODE_ENV === 'test') return;
  console[level](JSON.stringify({ level, ...fields }));
}
