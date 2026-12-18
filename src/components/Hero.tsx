import { ArrowRight, MessageCircle, MapPin, ChevronDown } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { STATS } from '@/data/site';

const HERO_IMAGE =
  'https://images.pexels.com/photos/40371837/pexels-photo-40371837.jpeg?auto=compress&cs=tinysrgb&w=1600';

export function Hero() {
  return (
    <section id="accueil" className="relative flex min-h-screen items-center overflow-hidden bg-primary-950">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Salle de musculation moderne avec haltères alignés"
          className="h-full w-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-950/85 to-primary-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-transparent to-primary-950/70" />
      </div>

      <div className="container-site relative z-10 pb-24 pt-32 sm:pb-28 lg:pt-36">
        <div className="max-w-2xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-400/40 bg-accent-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-300">
              <MapPin className="h-3.5 w-3.5" />
              Marrakech, Maroc
            </span>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-6 font-display text-4xl font-black leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Repousse tes limites,{' '}
              <span className="relative inline-block text-accent-400">
                transforme ton potentiel
                <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-accent-500/60" />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-200 sm:text-lg">
              Bienvenue chez <strong className="text-white">Atlas Fit Studio</strong>, votre salle
              de sport nouvelle génération au cœur de Marrakech. Équipements premium, coachs
              certifiés et une communauté qui vous tire vers le haut — chaque jour.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
              <a href="#services" className="btn-primary">
                Découvrir nos services
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn-outline">
                <MessageCircle className="h-4 w-4" />
                Nous contacter
              </a>
            </div>
          </Reveal>

          <Reveal delay={480} fade>
            <dl className="mt-14 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="border-l-2 border-accent-500/60 pl-4">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl font-bold text-white sm:text-[1.7rem]">
                    {stat.value}
                  </dd>
                  <dd className="mt-0.5 text-[0.7rem] font-medium uppercase tracking-wider text-neutral-400">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>

      <a
        href="#a-propos"
        aria-label="Descendre vers la section À propos"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-white/60 transition-colors hover:text-accent-400 sm:block"
      >
        <ChevronDown className="h-7 w-7 animate-bounce" />
      </a>
    </section>
  );
}
