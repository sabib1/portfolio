import { useState } from 'react';
import { ArrowUpRight, ArrowUp, Check } from 'lucide-react';
import { toast } from 'sonner';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Reveal, SectionLabel, BrandMark } from './Motion';

const CONTACT_EMAIL = 'sabibsarkar@gmail.com';
const initialForm = { name: '', email: '', subject: '', message: '', website: '' };

const buildMailtoUrl = ({ name, email, subject, message }) => {
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanSubject = subject.trim();
  const cleanMessage = message.trim();
  const emailSubject = `${cleanSubject || 'Portfolio inquiry'} — ${cleanName}`;
  const emailBody = [
    'Hi Sabib,',
    '',
    cleanMessage,
    '',
    '—',
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    cleanSubject ? `Topic: ${cleanSubject}` : null,
  ]
    .filter((line) => line !== null)
    .join('\r\n');
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
};

const ContactForm = () => {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);
  const [mailtoHref, setMailtoHref] = useState('');
  const [error, setError] = useState('');
  const change = (e) => { setForm((f) => ({ ...f, [e.target.name]: e.target.value })); setError(''); };
  const submit = (e) => {
    e.preventDefault();
    if (form.website.trim()) return;
    if (form.name.trim().length < 2 || form.message.trim().length < 10) {
      setError('Please enter your name and a message with at least 10 characters.');
      return;
    }
    setError('');
    const href = buildMailtoUrl(form);
    setMailtoHref(href);
    setSent(true);
    window.location.href = href;
    toast.success('Opening your email app with your note ready to send.');
  };
  if (sent) return <div className="contact-success" role="status" data-testid="contact-success">
    <span className="success-icon"><Check size={30}/></span>
    <h3 data-testid="contact-success-heading">Ready to send.</h3>
    <p data-testid="contact-success-description">Your email app should open with your message prefilled for<br/>{CONTACT_EMAIL}.</p>
    <a className="dark-button" href={mailtoHref} data-testid="open-mail-again">Open email app <ArrowUpRight size={17}/></a>
    <button type="button" className="contact-reset-link" onClick={() => { setSent(false); setForm(initialForm); setMailtoHref(''); }} data-testid="send-another-message">Write another note</button>
  </div>;
  return <form onSubmit={submit} className="contact-form" data-testid="contact-form">
    <div className="form-two-col">
      <label htmlFor="contact-name">YOUR NAME<Input id="contact-name" name="name" autoComplete="name" placeholder="Alex, for example" value={form.name} onChange={change} required minLength={2} maxLength={100} data-testid="contact-name-input"/></label>
      <label htmlFor="contact-email">EMAIL ADDRESS<Input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@somewhere.com" value={form.email} onChange={change} required maxLength={254} data-testid="contact-email-input"/></label>
    </div>
    <label htmlFor="contact-subject">WHAT BRINGS YOU HERE?
      <select id="contact-subject" name="subject" value={form.subject} onChange={change} required data-testid="contact-subject-select">
        <option value="" disabled>Select a reason to say hello</option>
        {['A project in mind', 'A full-time opportunity', 'A collaboration', 'Just saying hello'].map((reason) => <option key={reason} value={reason}>{reason}</option>)}
      </select>
    </label>
    <label htmlFor="contact-message">A LITTLE ABOUT YOUR IDEA<Textarea id="contact-message" name="message" placeholder="The big picture, the little details. I’m all ears." value={form.message} onChange={change} required minLength={10} maxLength={5000} rows={3} data-testid="contact-message-input"/></label>
    <div className="honeypot" aria-hidden="true"><label htmlFor="contact-website">Website<Input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={change} data-testid="contact-website-input"/></label></div>
    {error && <p className="form-error" role="alert" data-testid="contact-error">{error}</p>}
    <div className="form-submit-row">
      <span className="form-privacy" data-testid="contact-privacy">Just a conversation.<br/>No mailing lists, ever.</span>
      <button type="submit" className="dark-button" data-testid="contact-submit-button">Send your note<ArrowUpRight size={18}/></button>
    </div>
  </form>;
};

export const Contact = ({ profile }) => <>
  <section id="contact" className="contact-section section-space" data-testid="contact-section">
    <div className="page-width">
      <Reveal><SectionLabel number="04" id="contact">GOOD THINGS START WITH A HELLO</SectionLabel></Reveal>
      <div className="contact-layout">
        <Reveal className="contact-copy">
          <h2 className="contact-heading" data-testid="contact-heading">HAVE AN<br/>IDEA<span className="contact-question">?</span><br/><span>LET’S TALK.</span></h2>
          <p data-testid="contact-description">A project, a collaboration, or just a good conversation.<br/>I’d love to hear what you have in mind.</p>
          <div className="contact-availability mono" data-testid="contact-availability"><span className="status-dot"/>{profile.availability}</div>
        </Reveal>
        <Reveal className="contact-form-wrap" delay={0.12}><ContactForm/></Reveal>
      </div>
    </div>
  </section>
  <footer className="footer page-width" data-testid="site-footer">
    <div className="footer-top">
      <a href="#home" className="brand" aria-label="Sabib back to home" data-testid="footer-brand"><BrandMark testId="footer-avatar"/><span>Sabib</span></a>
      <p data-testid="footer-tagline">Thoughtfully designed. Carefully engineered.</p>
      <a className="back-to-top" href="#home" data-testid="back-to-top">Back to top <ArrowUp size={17}/></a>
    </div>
    <div className="footer-bottom mono">
      <span data-testid="footer-copyright">© {new Date().getFullYear()} {profile.name.toUpperCase()}</span>
      <span data-testid="footer-location">BASED IN {profile.location.toUpperCase()}</span>
    </div>
  </footer>
</>;