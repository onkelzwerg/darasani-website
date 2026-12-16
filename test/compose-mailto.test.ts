import { describe, expect, it } from 'vitest';
import { composeMailto, type ContactFields } from '../src/scripts/compose-mailto.ts';

const TO = 'hello@example.org';
const FIELDS: ContactFields = {
  name: 'Neema Joseph',
  role: 'Head teacher',
  school: 'Upendo Primary',
  phone: '0754 123 456',
  email: 'neema@example.org',
  message: 'We would like to see darasani.',
};

/** Splits a mailto address into recipient, decoded subject and decoded text. */
function parse(mailto: string) {
  expect(mailto.startsWith('mailto:')).toBe(true);
  const [to, query = ''] = mailto.slice('mailto:'.length).split('?');
  const params = Object.fromEntries(
    query.split('&').map((pair) => {
      const [key, value = ''] = pair.split('=');
      return [key, decodeURIComponent(value)];
    }),
  );
  return { to, subject: params.subject, body: params.body, keys: Object.keys(params) };
}

describe('composeMailto', () => {
  it('addresses the email to the contact address with subject and text', () => {
    const mail = parse(composeMailto(FIELDS, 'en', TO));
    expect(mail.to).toBe(TO);
    expect(mail.keys).toEqual(['subject', 'body']);
    for (const value of Object.values(FIELDS)) expect(mail.body).toContain(value);
  });

  it('writes the subject in the language of the page', () => {
    const en = parse(composeMailto(FIELDS, 'en', TO)).subject;
    const sw = parse(composeMailto(FIELDS, 'sw', TO)).subject;
    expect(en).toContain('Upendo Primary');
    expect(sw).toContain('Upendo Primary');
    expect(en).not.toBe(sw);
    expect(en).toMatch(/darasani/);
    expect(sw).toMatch(/darasani/);
  });

  it('labels the fields in the language of the page', () => {
    expect(parse(composeMailto(FIELDS, 'en', TO)).body).toContain(
      'Phone or WhatsApp: 0754 123 456',
    );
    expect(parse(composeMailto(FIELDS, 'sw', TO)).body).toContain('Simu au WhatsApp: 0754 123 456');
  });

  it('encodes umlauts and other letters outside ASCII', () => {
    const mailto = composeMailto(
      { ...FIELDS, name: 'Jürgen Müller', school: 'Shule ya Mwenge – Moshi' },
      'en',
      TO,
    );
    expect(mailto).not.toMatch(/[^\x21-\x7e]/); // only printable ASCII, no spaces
    expect(mailto).toContain('J%C3%BCrgen');
    const mail = parse(mailto);
    expect(mail.body).toContain('Jürgen Müller');
    expect(mail.subject).toContain('Shule ya Mwenge – Moshi');
  });

  it('keeps line breaks of the message as CRLF', () => {
    const mailto = composeMailto(
      { ...FIELDS, message: 'Line one\nLine two\r\nLine three' },
      'en',
      TO,
    );
    expect(mailto).not.toMatch(/%0A(?<!%0D%0A)/);
    expect(parse(mailto).body).toContain('Line one\r\nLine two\r\nLine three');
  });

  it('encodes & and # so they do not end the subject or the text', () => {
    const mailto = composeMailto(
      { ...FIELDS, school: 'St. Mary & St. Joseph #2', message: 'Fees & exams? #urgent' },
      'en',
      TO,
    );
    expect(mailto).not.toContain('#');
    const mail = parse(mailto);
    expect(mail.keys).toEqual(['subject', 'body']);
    expect(mail.subject).toContain('St. Mary & St. Joseph #2');
    expect(mail.body).toContain('Fees & exams? #urgent');
  });

  it('leaves out empty optional fields', () => {
    const body = parse(composeMailto({ ...FIELDS, email: '', role: '' }, 'en', TO)).body;
    expect(body).not.toMatch(/Email/);
    expect(body).not.toMatch(/Role/);
    expect(body).toContain('Name: Neema Joseph');
  });

  it('trims the values', () => {
    const body = parse(composeMailto({ ...FIELDS, name: '  Neema Joseph \n' }, 'en', TO)).body;
    expect(body).toContain('Name: Neema Joseph\r\n');
  });
});
