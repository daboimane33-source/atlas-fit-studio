import { useState } from 'react';
import type { FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const INITIAL: FormState = { name: '', email: '', subject: '', message: '' };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 3) {
    errors.name = 'Veuillez saisir votre nom complet (3 caractères minimum).';
  }
  if (!EMAIL_RE.test(form.email.trim())) {
    errors.email = 'Veuillez saisir une adresse e-mail valide.';
  }
  if (form.subject.trim().length < 3) {
    errors.subject = 'Veuillez préciser le sujet de votre message.';
  }
  if (form.message.trim().length < 10) {
    errors.message = 'Votre message doit contenir au moins 10 caractères.';
  }
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormState, value: string) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (touched[field]) {
      setErrors(validate(next));
    }
  };

  const blur = (field: keyof FormState) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(form));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm(INITIAL);
      setTouched({});
      window.setTimeout(() => setSubmitted(false), 6000);
    }
  };

  const fieldState = (field: keyof FormState) => {
    if (!touched[field]) return '';
    return errors[field] ? 'error' : 'valid';
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="section-label">Contact</p>
            <h2 className="section-title">
              Parlons de vos <span className="text-accent-500">objectifs</span>
            </h2>
            <p className="mt-4 text-neutral-600">
              Une question, un essai gratuit, un programme sur mesure ? Écrivez-nous, nous répondons
              sous 24 heures.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-5 rounded-3xl bg-primary-950 p-8 text-white">
              <h3 className="font-display text-xl font-bold">Nos coordonnées</h3>
              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold">Adresse</p>
                    <p className="mt-0.5 text-neutral-300">
                      123 Avenue Mohammed VI, Quartier Guéliz, 40000 Marrakech, Maroc
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold">Téléphone</p>
                    <a
                      href="tel:+212524345678"
                      className="mt-0.5 block text-neutral-300 transition-colors hover:text-accent-400"
                    >
                      +212 5 24 34 56 78
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold">E-mail</p>
                    <a
                      href="mailto:contact@atlasfitstudio.ma"
                      className="mt-0.5 block text-neutral-300 transition-colors hover:text-accent-400"
                    >
                      contact@atlasfitstudio.ma
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold">Horaires</p>
                    <p className="mt-0.5 text-neutral-300">Lundi – Samedi : 6h00 – 23h00</p>
                    <p className="text-neutral-300">Dimanche : 9h00 – 20h00</p>
                  </div>
                </li>
              </ul>
              <div className="mt-auto overflow-hidden rounded-2xl border border-white/10">
                <img
                  src="https://images.pexels.com/photos/19025674/pexels-photo-19025674.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                  alt="Haltères dans la salle Atlas Fit Studio"
                  className="aspect-[16/7] w-full object-cover opacity-80"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-3">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-3xl border border-neutral-200 bg-neutral-50 p-8 shadow-sm sm:p-10"
            >
              {submitted && (
                <div
                  role="status"
                  className="mb-6 flex items-center gap-3 rounded-xl bg-success-500/10 px-4 py-3.5 text-sm font-semibold text-success-600 ring-1 ring-success-500/30"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  Merci ! Votre message a bien été envoyé. Nous vous répondrons très vite.
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-primary-950">
                    Nom complet <span className="text-accent-500">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Ex. Yassine El Amrani"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    onBlur={() => blur('name')}
                    aria-invalid={Boolean(touched.name && errors.name)}
                    className={`input-field ${fieldState('name')}`}
                  />
                  {touched.name && errors.name && (
                    <p className="error-text" role="alert">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-primary-950">
                    Adresse e-mail <span className="text-accent-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="vous@exemple.com"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    onBlur={() => blur('email')}
                    aria-invalid={Boolean(touched.email && errors.email)}
                    className={`input-field ${fieldState('email')}`}
                  />
                  {touched.email && errors.email && (
                    <p className="error-text" role="alert">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold text-primary-950">
                    Sujet <span className="text-accent-500">*</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Ex. Demande d’essai gratuit"
                    value={form.subject}
                    onChange={(e) => update('subject', e.target.value)}
                    onBlur={() => blur('subject')}
                    aria-invalid={Boolean(touched.subject && errors.subject)}
                    className={`input-field ${fieldState('subject')}`}
                  />
                  {touched.subject && errors.subject && (
                    <p className="error-text" role="alert">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-primary-950">
                    Message <span className="text-accent-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Bonjour, je souhaite en savoir plus sur vos offres…"
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    onBlur={() => blur('message')}
                    aria-invalid={Boolean(touched.message && errors.message)}
                    className={`input-field resize-none ${fieldState('message')}`}
                  />
                  {touched.message && errors.message && (
                    <p className="error-text" role="alert">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
                <Send className="h-4 w-4" />
                Envoyer
              </button>
              <p className="mt-4 text-xs text-neutral-500">
                * Champs obligatoires. Site de démonstration : aucun message n’est réellement transmis.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
