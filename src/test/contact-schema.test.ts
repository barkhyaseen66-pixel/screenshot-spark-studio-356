import { describe, it, expect } from 'vitest';
import { contactSchema } from '@/lib/contact-schema';
const valid = { name: 'Jane Reader', email: 'jane@example.com', subject: 'Book enquiry', message: 'I would like to learn more about Clyde.' };
describe('Contact validation', () => {
 it('accepts a complete enquiry and trims text', () => { expect(contactSchema.parse({ ...valid, name: ' Jane Reader ' }).name).toBe('Jane Reader'); });
 it('rejects invalid email addresses', () => { expect(contactSchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false); });
 it('requires a full name, subject and meaningful message', () => { for (const input of [{ ...valid, name: '' }, { ...valid, subject: '' }, { ...valid, message: 'short' }]) expect(contactSchema.safeParse(input).success).toBe(false); });
});
