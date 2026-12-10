import { useId, useRef, useState } from 'react';
import { createMailto, submitContact, validateContact } from '../lib/contact';
import { ArrowIcon } from './ui/Icons';
const blank = { name: '', email: '', message: '', 'bot-field': '' };
export default function ContactForm({ mode = process.env.REACT_APP_CONTACT_MODE || 'mailto' }) {
  const id = useId(), form = useRef(null);
  const [values, setValues] = useState(blank), [errors, setErrors] = useState({}), [status, setStatus] = useState('idle'), [draft, setDraft] = useState('');
  function change(event) {
    const { name, value } = event.target;
    setValues(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: undefined }));
    setStatus('idle'); setDraft('');
  }
  async function send(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const invalid = validateContact(values);
    setErrors(invalid);
    if (Object.keys(invalid).length) { setStatus('invalid'); form.current?.elements.namedItem(Object.keys(invalid)[0])?.focus(); return; }
    if (mode !== 'netlify') { setDraft(createMailto(values)); setStatus('draft'); return; }
    setStatus('sending');
    try { await submitContact(values); setStatus('success'); setValues(blank); }
    catch { setStatus('error'); }
  }
  return <form ref={form} className="rx-contact-form" name="contact" method="POST" onSubmit={send} noValidate>
    <h2>Say hello.</h2><input type="hidden" name="form-name" value="contact" />
    <p hidden aria-hidden="true"><label>Leave this field empty<input name="bot-field" tabIndex={-1} autoComplete="off" value={values['bot-field']} onChange={change} /></label></p>
    <fieldset disabled={status === 'sending'}><legend className="rx-visually-hidden">Your message</legend>
      {[['name','Your name','text','name'],['email','Email address','email','email']].map(([name,label,type,autoComplete]) => <div className="rx-form-field" key={name}><label htmlFor={`${id}-${name}`}>{label}<span aria-hidden="true">*</span></label><input id={`${id}-${name}`} type={type} name={name} autoComplete={autoComplete} value={values[name]} onChange={change} maxLength={name === 'name' ? 120 : 254} required aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${id}-${name}-error` : undefined} placeholder={name === 'name' ? 'Your full name' : 'hello@example.com'} />{errors[name] && <p id={`${id}-${name}-error`} className="rx-field-error">{errors[name]}</p>}</div>)}
      <div className="rx-form-field"><label htmlFor={`${id}-message`}>Message<span aria-hidden="true">*</span></label><textarea id={`${id}-message`} name="message" value={values.message} onChange={change} required maxLength={5000} rows={5} placeholder="Tell me a little about what you have in mind…" aria-invalid={!!errors.message} aria-describedby={errors.message ? `${id}-message-error` : undefined} />{errors.message && <p id={`${id}-message-error`} className="rx-field-error">{errors.message}</p>}</div>
      <button className="rx-arrow-link rx-form-submit" type="submit" disabled={status === 'sending'}><span className="rx-arrow-box"><ArrowIcon /></span><span>{status === 'sending' ? 'Sending…' : mode === 'netlify' ? 'Send message' : 'Prepare email draft'}</span></button>
    </fieldset>
    {mode !== 'netlify' && <p className="rx-form-note">Prepare an email draft, then send it from your own email app.</p>}
    {status === 'invalid' && <p className="rx-form-feedback" role="alert">Please check the highlighted fields.</p>}
    {status === 'error' && <p className="rx-form-feedback rx-field-error" role="alert">I couldn’t send your message. Your draft is still here. Please try again or email me directly.</p>}
    {status === 'success' && <p className="rx-form-feedback" role="status">Message sent. Thank you for getting in touch.</p>}
    {status === 'draft' && <div className="rx-form-feedback" role="status"><p>Your draft is ready. Send it from your email app.</p><a className="rx-text-link" href={draft}>Open prepared email</a></div>}
  </form>;
}
