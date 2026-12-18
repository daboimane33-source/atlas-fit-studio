import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const LOGO_SRC = `${import.meta.env.BASE_URL}Atlas_Fitness_Mountain_Emblem.png`;

export function Footer() {
  return (
    <footer className="bg-primary-950 text-neutral-300">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <a href="#accueil" className="flex items-center gap-2.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center">
              <img
                src={LOGO_SRC}
                alt="Logo Atlas Fit Studio"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-display text-lg font-bold text-white">
              Atlas Fit <span className="text-accent-400">Studio</span>
            </span>
          </a>
          <p className="mt-4 text-sm leading-relaxed text-neutral-400">
            Votre salle de sport moderne à Marrakech. Repousse tes limites, transforme ton
            potentiel.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { icon: Instagram, label: 'Instagram' },
              { icon: Facebook, label: 'Facebook' },
              { icon: Youtube, label: 'YouTube' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#accueil"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-all duration-300 hover:-translate-y-1 hover:border-accent-400 hover:bg-accent-500 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
            Navigation
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ['Accueil', '#accueil'],
              ['À propos', '#a-propos'],
              ['Nos services', '#services'],
              ['Nos produits', '#produits'],
              ['Contact', '#contact'],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="transition-colors hover:text-accent-400">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
            Nos services
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>Musculation</li>
            <li>Fitness</li>
            <li>Coaching sportif</li>
            <li>Bilan physique gratuit</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
              <span>123 Avenue Mohammed VI, Quartier Guéliz, 40000 Marrakech, Maroc</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-accent-400" />
              <a href="tel:+212524345678" className="transition-colors hover:text-accent-400">
                +212 5 24 34 56 78
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-accent-400" />
              <a
                href="mailto:contact@atlasfitstudio.ma"
                className="transition-colors hover:text-accent-400"
              >
                contact@atlasfitstudio.ma
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="container-site text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} Atlas Fit Studio — Marrakech, Maroc. Tous droits réservés.
          Projet de démonstration.
        </p>
      </div>
    </footer>
  );
}
