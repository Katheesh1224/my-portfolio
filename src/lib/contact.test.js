import { createMailto, submitContact, validateContact } from './contact';
const values = { name: 'Jane & Co', email: 'jane@example.com', message: 'A booking flow? Budget = TBD & details follow.', 'bot-field': '' };
test.each(['me@example..com', 'me@exa_mple.com', 'me@example.com/', 'me@-example.com'])('rejects the malformed domain in %s', email => {
  expect(validateContact({ ...values, email }).email).toBeTruthy();
});
test('whitespace and malformed addresses cannot pass validation', () => {
  expect(validateContact({ name: '  ', email: 'invalid', message: ' \n ' })).toEqual(expect.objectContaining({ name: expect.any(String), email: expect.any(String), message: expect.any(String) }));
  expect(validateContact(values)).toEqual({});
});
test('Netlify receives the complete URL-encoded form contract and failures reject', async () => {
  const transport = jest.fn().mockResolvedValue({ ok: true });
  await submitContact(values, transport);
  const [url, request] = transport.mock.calls[0];
  expect(url).toBe('/'); expect(request.method).toBe('POST');
  const body = new URLSearchParams(request.body);
  expect(body.get('form-name')).toBe('contact'); expect(body.get('bot-field')).toBe('');
  expect(body.get('name')).toBe('Jane & Co'); expect(body.get('message')).toBe(values.message);
  await expect(submitContact(values, async () => ({ ok: false }))).rejects.toThrow();
  await expect(submitContact(values, async () => { throw new Error('Offline'); })).rejects.toThrow('Offline');
});
test('email draft encoding preserves punctuation without creating unintended query fields', () => {
  const link = new URL(createMailto(values));
  expect(link.protocol).toBe('mailto:'); expect(link.pathname).toBe('kgobi24lk@gmail.com');
  expect(link.searchParams.get('subject')).toBe('Portfolio enquiry from Jane & Co');
  expect(link.searchParams.get('body')).toContain(values.message);
  expect([...link.searchParams.keys()]).toEqual(['subject','body']);
});
