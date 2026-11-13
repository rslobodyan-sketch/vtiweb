export const VISITOR_ERRORS = {
  required: "Please complete the required fields.",
  email: "Please enter a valid email address.",
  generic: "Unable to send your inquiry.",
} as const;

export const allowedVisitorErrors = new Set<string>(Object.values(VISITOR_ERRORS));

export function visitorSafeError(message?: string) {
  if (message && allowedVisitorErrors.has(message)) return message;
  return VISITOR_ERRORS.generic;
}
