export type ConnectorDisplayState = 'loading' | 'unavailable' | 'connected' | 'sync-issue' | 'needs-attention' | 'disconnected';

export function getConnectorDisplayState(input: {
  loading: boolean;
  unavailable: boolean;
  connectionStatus: string | null | undefined;
  syncFailed: boolean;
}): ConnectorDisplayState {
  if (input.unavailable) return 'unavailable';
  if (input.loading) return 'loading';
  if (input.connectionStatus === 'connected') return input.syncFailed ? 'sync-issue' : 'connected';
  if (input.connectionStatus === 'error') return 'needs-attention';
  return 'disconnected';
}
