import { Flame, Target, Users, Leaf, CheckCircle2 } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { VALUES } from '@/data/site';

const ICONS = { flame: Flame, target: Target, users: Users, leaf: Leaf } as const;

const ABOUT_IMAGE =
  'https://images.pexels.com/photos/9545909/pexels-photo-9545909.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const COACH_IMAGE =
  'https://images.pexels.com/photos/5646004/pexels-photo-5646004.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const OBJECTIFS = [
  'Vous aider à atteindre vos objectifs, quel que soit votre niveau',
  'Rendre le sport accessible, encadré et agréable',
  'Créer une communauté soudée et bienveillante',
];

export function About() {
  return (
    <section id="a-propos" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-primary-900/20">
              <img
                src={ABOUT_IMAGE}
                alt="Intérieur de la salle Atlas Fit Studio avec équipements"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-1/2 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:block lg:-right-8">
              <img
                src={COACH_IMAGE}
                alt="Coach accompagnant un adhérent en étirements"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -top-5 -left-3 rounded-2xl bg-accent-500 px-5 py-4 text-white shadow-lg shadow-accent-500/30 lg:-left-6">
              <p className="font-display text-2xl font-black leading-none">8+</p>
              <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-widest">
                ans d’expérience
              </p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="section-label">À propos du studio</p>
            <h2 className="section-title">
              Plus qu’une salle, <span className="text-accent-500">une vraie communauté</span>
            </h2>
            <p className="mt-5 leading-relaxed text-neutral-600">
              Ouvert depuis 2017 au cœur de Guéliz, <strong>Atlas Fit Studio</strong> est né d’une
              ambition simple : offrir aux Marrakchis un espace moderne où chacun peut s’entraîner
              sérieusement, sans jugement et avec un véritable accompagnement.
            </p>
            <p className="mt-4 leading-relaxed text-neutral-600">
              Notre mission : vous accompagner pas à pas vers la meilleure version de vous-même, à
              travers un encadrement de qualité, des équipements dernière génération et une
              ambiance qui donne envie de revenir.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <ul className="mt-6 space-y-2.5">
              {OBJECTIFS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-neutral-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success-500" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {VALUES.map(({ icon, title, text }) => {
                const Icon = ICONS[icon];
                return (
                  <div
                    key={title}
                    className="group rounded-2xl border border-neutral-200 bg-neutral-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg hover:shadow-accent-500/10"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-900 text-accent-400 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3.5 font-display text-base font-bold text-primary-950">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{text}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
