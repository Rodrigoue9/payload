import crypto from 'node:crypto';
export function generateApiSecret(length = 32): string {
  return crypto.randomBytes(length).toString('hex');
}