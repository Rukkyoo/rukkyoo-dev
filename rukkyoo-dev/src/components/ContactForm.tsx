import { useState, type FormEvent } from 'react';
import { outlet } from '../data/site';

type Status =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'sent'; email: string }
  | { state: 'error'; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name')),
      email: String(data.get('email')),
      message: String(data.get('message')),
      company: String(data.get('company')),
    };
    setStatus({ state: 'sending' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result: { error?: string } = await res.json();
      if (!res.ok) {
        setStatus({ state: 'error', message: result.error ?? "The message couldn't be sent. Try again." });
        return;
      }
      form.reset();
      setStatus({ state: 'sent', email: payload.email });
    } catch {
      setStatus({ state: 'error', message: "Couldn't reach the server. Check your connection, or email me directly." });
    }
  };

  return (
    <form className="form" onSubmit={submit} noValidate={false}>
      <h3 className="form__heading">{outlet.formHeading}</h3>
      <label className="field">
        <span className="field__label">Name</span>
        <input name="name" type="text" required maxLength={100} autoComplete="name" />
      </label>
      <label className="field">
        <span className="field__label">Email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="field">
        <span className="field__label">Message</span>
        <textarea name="message" required maxLength={5000} rows={5} />
      </label>
      <input className="form__trap" name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form__foot">
        <button className="btn" type="submit" disabled={status.state === 'sending'}>
          <span className="btn__fill" aria-hidden="true" />
          <span className="btn__label">{status.state === 'sending' ? 'Sending' : 'Send message'}</span>
        </button>
        <p className="form__status" role="status" aria-live="polite">
          {status.state === 'sent' && `${outlet.sent} ${status.email}.`}
          {status.state === 'error' && status.message}
        </p>
      </div>
    </form>
  );
}
