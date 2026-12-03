import { SchemaPath, validate } from '@angular/forms/signals';

// Liste des emails interdits (modifiable)
export const BLACKLISTED_EMAILS = ['student@mailinator.com', 'student@guerrillamail.com', 'student@10minutemail.com'];

// Validateur personnalisé : refuse les emails de la blacklist
export function blacklist(path: SchemaPath<string>, forbidden: string[] = BLACKLISTED_EMAILS) {
  validate(path, (ctx) => {
    const value = ctx.value().trim().toLowerCase();
    if (value && forbidden.includes(value)) {
      return { kind: 'blacklist', message: 'Cet email est interdit' };
    }
    return undefined;
  });
}