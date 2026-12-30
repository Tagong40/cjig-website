'use server';

type Values = { name?: string; email?: string; phone?: string; role?: string; message?: string };

export type ContactState = {
  status: 'idle' | 'invalid' | 'failed' | 'sent';
  message?: string;
  values?: Values;
  errors?: Partial<Record<keyof Values, string>>;
};

const roles = ['Volunteer', 'Partner', 'Donor'];

export async function sendMessage(_previous: ContactState, form: FormData): Promise<ContactState> {
  const text = (name: string) => {
    const value = form.get(name);
    return typeof value === 'string' ? value.trim() : '';
  };
  if (text('website')) return { status: 'sent' }; // caught by the spam trap

  const values = { name: text('name'), email: text('email'), phone: text('phone'), role: text('role'), message: text('message') };
  const errors: ContactState['errors'] = {};
  if (!values.name || values.name.length > 120) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || values.email.length > 200) errors.email = 'Enter an email address like name@example.com.';
  if (values.phone.length > 40) errors.phone = 'Enter a shorter phone number.';
  if (!values.message) errors.message = 'Write a message.';
  else if (values.message.length > 5000) errors.message = 'Keep your message under 5,000 characters.';
  if (!roles.includes(values.role)) values.role = roles[0];
  if (Object.keys(errors).length > 0) return { status: 'invalid', values, errors };

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error('Contact form: RESEND_API_KEY, CONTACT_TO and CONTACT_FROM must all be set. The message was not sent.');
    return { status: 'failed', values, message: 'Your message was not sent, because this form is not connected yet. Please try again later.' };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: values.email,
        subject: `Website message from a potential ${values.role.toLowerCase()}: ${values.name.replace(/\s+/g, ' ')}`,
        text: `Name: ${values.name}\nEmail: ${values.email}\nContact No: ${values.phone || 'not given'}\nPotential: ${values.role}\n\n${values.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend answered ${response.status}`);
    return { status: 'sent' };
  } catch (error) {
    console.error('Contact form:', error);
    return { status: 'failed', values, message: 'Your message was not sent. Please try again in a few minutes.' };
  }
}
