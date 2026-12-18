import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const LOGO_SRC = `${import.meta.env.BASE_URL}Atlas_Fitness_Mountain_Emblem.png`;

const LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#services', label: 'Nos services' },
  { href: '#produits', label: 'Nos produits' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#accueil');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      (s): s is Element => Boolean(s)
    );
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-primary-950/95 shadow-lg shadow-primary-950/40 backdrop-blur'
          : 'bg-primary-950/60 backdrop-blur-sm'
      }`}
    >
      <nav
        className="container-site flex h-16 items-center justify-between lg:h-[4.5rem]"
        aria-label="Navigation principale"
      >
        <a
          href="#accueil"
          className="group flex shrink-0 items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
            <img
              src={LOGO_SRC}
              alt="Logo Atlas Fit Studio"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="whitespace-nowrap font-display text-lg font-bold leading-tight text-white">
            Atlas Fit <span className="text-accent-400">Studio</span>
          </span>
        </a>

        <div className="ml-auto hidden shrink-0 items-center gap-4 lg:flex xl:gap-6">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link whitespace-nowrap ${active === link.href ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary !px-5 !py-2.5">
            <Phone className="h-4 w-4" />
            Essai gratuit
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-white transition-colors hover:border-accent-400 hover:text-accent-300 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={`pointer-events-none fixed inset-0 top-16 z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto bg-primary-950/98 backdrop-blur transition-all duration-300 lg:hidden ${
          open ? 'visible pointer-events-auto opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div
          className={`container-site flex min-h-full flex-col gap-1 pt-6 transition-transform duration-300 ${
            open ? 'translate-y-0' : '-translate-y-3'
          }`}
        >
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-4 font-display text-2xl font-semibold transition-colors ${
                  active === link.href ? 'text-accent-400' : 'text-white hover:text-accent-300'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-6">
              <Phone className="h-4 w-4" />
              Essai gratuit
            </a>
        </div>
      </div>
    </header>
  );
}
