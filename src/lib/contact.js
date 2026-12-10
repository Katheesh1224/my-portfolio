import { profile } from '../data/portfolio';
export function validateContact(values) {
  const errors = {};
  if (!values.name?.trim()) errors.name = 'Please enter your name.';
  const email = values.email?.trim() || '';
  const validEmail = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i;
  if (!validEmail.test(email)) errors.email = 'Please enter a valid email address.';
  if (!values.message?.trim()) errors.message = 'Please enter a message.';
  return errors;
}
export async function submitContact(values, fetchImpl = fetch) {
  const response = await fetchImpl('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': 'contact', name: values.name.trim(), email: values.email.trim(), message: values.message.trim(), 'bot-field': values['bot-field'] || '' }).toString() });
  if (!response.ok) throw new Error('Message delivery failed.');
}
export function createMailto(values) {
  return `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`)}&body=${encodeURIComponent(`Hello Gobikatheesh,\n\n${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`)}`;
}
