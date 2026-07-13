export const CUSTOMER_SESSION_KEY = 'lumasprig_customer';

export interface Customer {
  firstName: string;
  email: string;
}

export function parseCustomer(raw: string | null): Customer | null {
  if (!raw) return null;

  try {
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value) || typeof value.firstName !== 'string' || typeof value.email !== 'string') {
      return null;
    }

    return { firstName: value.firstName, email: value.email };
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
