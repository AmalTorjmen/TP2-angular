
import { SchemaPath, validate } from '@angular/forms/signals';

// Liste des domaines email interdits
export const BLACKLISTED_EMAILS: RegExp[] = [
  /^[^@]+@mailinator\.com$/i,
  /^[^@]+@guerrillamail\.com$/i,
  /^[^@]+@10minutemail\.com$/i
];

// Validateur personnalisé : refuse les emails blacklistés
export function blacklist(
  path: SchemaPath<string>,
  forbidden: RegExp[] = BLACKLISTED_EMAILS
) {
  validate(path, (ctx) => {
    const value = (ctx.value() ?? '').trim().toLowerCase();

    if (value && forbidden.some(pattern => pattern.test(value))) {
      return {
        kind: 'blacklist',
        message: 'Cet email est interdit'
      };
    }

    return undefined;
  });
}
