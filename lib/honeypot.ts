// The contact form's hidden contact_ref field: people never see it, so any
// value means a bot filled every field.
export function isHoneypotFilled(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const value = (body as { contact_ref?: unknown }).contact_ref;
  return value != null && String(value).trim() !== "";
}
