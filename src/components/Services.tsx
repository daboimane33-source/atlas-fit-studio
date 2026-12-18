import { Dumbbell, HeartPulse, ClipboardList, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SERVICES } from '@/data/site';

const ICONS: Record<string, LucideIcon> = {
  dumbbell: Dumbbell,
  'heart-pulse': HeartPulse,
  whistle: ClipboardList,
};

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-primary-950 py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="container-site relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="section-label">Nos services</p>
            <h2 className="section-title !text-white">
              Des entraînements pensés <span className="text-accent-400">pour vous</span>
            </h2>
            <p className="mt-4 text-neutral-300">
              Trois univers complémentaires pour progresser en force, en endurance et en confiance,
              encadrés par des coachs passionnés.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon];
            return (
              <Reveal key={service.title} delay={index * 130}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-primary-900/70 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-accent-400/40 hover:shadow-2xl hover:shadow-accent-500/10">
                  <div className="relative overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500 text-white shadow-lg shadow-accent-500/40 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-white">{service.title}</h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-neutral-300">
                      {service.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.7rem] font-medium text-neutral-200"
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-400 transition-colors hover:text-accent-300"
                    >
                      En savoir plus
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
