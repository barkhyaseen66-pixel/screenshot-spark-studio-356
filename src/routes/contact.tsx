import { createFileRoute } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { sendContact } from '@/lib/contact.functions';
import { contactSchema } from '@/lib/contact-schema';
import { pageMeta } from '@/lib/site-content';
export const Route = createFileRoute('/contact')({ head: () => pageMeta('Contact | Niki Tucci Books', 'Get in touch with Niki Tucci Books about Clyde’s adventures, reading and author enquiries.'), component: Contact });
function Contact() {
 const send = useServerFn(sendContact);
 const mutation = useMutation({ mutationFn: send });
 const [validation, setValidation] = useState('');
 async function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault(); setValidation('');
  const form = event.currentTarget;
  const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
  if (!parsed.success) { setValidation(parsed.error.issues[0]?.message ?? 'Please check your entries.'); return; }
  mutation.mutate({ data: parsed.data });
 }
 return <section className="container contact-page"><div className="contact-intro"><span className="eyebrow">GOOD STORIES START WITH HELLO</span><h1>Let’s <em>Connect.</em></h1><p>Whether you’re a reader, parent, educator, or simply interested in learning more about Niki Tucci and Clyde’s adventures, we’d love to hear from you.</p><div className="contact-note"><span>READERS · PARENTS · EDUCATORS</span><h3>A little message.<br/>A meaningful connection.</h3></div></div><div className="contact-form-panel">{mutation.isSuccess && mutation.data.ok ? <div className="contact-success" role="status"><CheckCircle2 size={36}/><h2>Thank you for reaching out.</h2><p>Your message has been received by Niki Tucci Books.</p><button className="text-link" onClick={() => mutation.reset()}>Send another message <ArrowUpRight size={17}/></button></div> : <form onSubmit={submit}><div className="form-row"><label>Full Name<input name="name" autoComplete="name" required minLength={2} maxLength={150} placeholder="Your full name" /></label><label>Email Address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label></div><label>Subject<input name="subject" required minLength={2} maxLength={200} placeholder="What would you like to talk about?" /></label><label>Message<textarea name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Tell us a little more…"/></label><div className="honeypot" aria-hidden="true"><label>Website<input name="trap" tabIndex={-1} autoComplete="off"/></label></div>{(validation || mutation.isError || (mutation.isSuccess && !mutation.data.ok)) && <p className="form-error" role="alert">{validation || 'Your message could not be sent. Please try again.'}</p>}<button className="button" disabled={mutation.isPending}>{mutation.isPending ? <>Sending… <Loader2 className="animate-spin" size={17}/></> : <>Send Message <ArrowUpRight size={17}/></>}</button><p className="form-privacy">Your details are used only to respond to your enquiry.</p></form>}</div></section>;
}
