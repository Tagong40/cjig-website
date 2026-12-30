'use client';

import { motion } from 'motion/react';
import { useActionState, useEffect, useRef, useState } from 'react';
import { type ContactState, sendMessage } from '@/lib/contact';

const roles = ['Volunteer', 'Partner', 'Donor'];
const initial: ContactState = { status: 'idle' };

export function ContactForm({ defaultRole }: { defaultRole?: string }) {
  const [round, setRound] = useState(0);
  return <Form key={round} defaultRole={defaultRole} onReset={() => setRound(round + 1)} />;
}

function Form({ defaultRole, onReset }: { defaultRole?: string; onReset: () => void }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const notice = useRef<HTMLDivElement>(null);
  const { values = {}, errors = {} } = state;

  useEffect(() => {
    if (state.status === 'sent' || state.status === 'failed') notice.current?.focus();
  }, [state]);

  if (state.status === 'sent') {
    return (
      <motion.div className="form-sent" ref={notice} tabIndex={-1} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true">
          <circle cx="28" cy="28" r="28" fill="#00A7A7" />
          <motion.path d="M17 29l8 8 15-17" fill="none" stroke="#0B2D45" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25, duration: 0.4 }} />
        </svg>
        <h2>Thank you. Your message is on its way.</h2>
        <p>Someone from CJIG will reply by email.</p>
        <button type="button" className="button button-outline" onClick={onReset}>Send another message</button>
      </motion.div>
    );
  }

  const field = (name: 'name' | 'email' | 'phone' | 'message') => ({
    id: name,
    name,
    defaultValue: values[name],
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: 'name' | 'email' | 'phone' | 'message') =>
    errors[name] ? <p className="field-error" id={`${name}-error`}>{errors[name]}</p> : null;
  const chosen = values.role ?? defaultRole ?? roles[0];

  return (
    <form action={action} className="contact-form">
      {state.status === 'failed' && (
        <div className="form-failed" ref={notice} tabIndex={-1} role="alert">{state.message}</div>
      )}
      <div className="field">
        <label htmlFor="name">Name</label>
        <input {...field('name')} type="text" autoComplete="name" required maxLength={120} />
        {error('name')}
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input {...field('email')} type="email" autoComplete="email" required maxLength={200} />
        {error('email')}
      </div>
      <div className="field">
        <label htmlFor="phone">Contact No. (optional)</label>
        <input {...field('phone')} type="tel" autoComplete="tel" maxLength={40} />
        {error('phone')}
      </div>
      <fieldset key={chosen}>
        <legend>You are a potential</legend>
        <div className="role-options">
          {roles.map((role) => (
            <label key={role}>
              <input type="radio" name="role" value={role} defaultChecked={role === chosen} />
              {role}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea {...field('message')} rows={5} required maxLength={5000} />
        {error('message')}
      </div>
      {/* Hidden from people; automated spam tends to fill it in. */}
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="button button-large" disabled={pending}>{pending ? 'Sending…' : 'Send message'}</button>
    </form>
  );
}
