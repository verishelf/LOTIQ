export function isConfirmedLeadCaptureResponse(value: unknown): boolean {
  return typeof value === 'object'
    && value !== null
    && (value as { captured?: unknown }).captured === true;
}
