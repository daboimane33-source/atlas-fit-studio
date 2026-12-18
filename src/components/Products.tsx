import { useState } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { PRODUCTS } from '@/data/site';

export function Products() {
  const [ordered, setOrdered] = useState<string | null>(null);

  const handleOrder = (name: string) => {
    setOrdered(name);
    window.setTimeout(() => setOrdered(null), 3500);
  };

  return (
    <section id="produits" className="bg-neutral-100 py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="section-label">Nos produits</p>
            <h2 className="section-title">
              Équipez-vous comme <span className="text-accent-500">un pro</span>
            </h2>
            <p className="mt-4 text-neutral-600">
              Une sélection d’accessoires essentiels, disponibles directement à l’accueil du studio.
              Commandez en quelques secondes, récupérez sur place.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
          {PRODUCTS.map((product, index) => {
            const isOrdered = ordered === product.name;
            return (
              <Reveal key={product.name} delay={index * 110}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-neutral-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary-900/10">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    {product.tag && (
                      <span className="absolute left-3 top-3 rounded-full bg-accent-500 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white shadow-md">
                        {product.tag}
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 rounded-full bg-primary-950/90 px-3.5 py-1.5 font-display text-sm font-bold text-accent-400 backdrop-blur">
                      {product.price} MAD
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-base font-bold text-primary-950">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-neutral-600">
                      {product.description}
                    </p>

                    <div className="mt-5">
                      {isOrdered ? (
                        <div className="flex items-center justify-center gap-2 rounded-xl bg-success-500/10 px-4 py-3 text-sm font-semibold text-success-600 ring-1 ring-success-500/30">
                          <Check className="h-4 w-4" />
                          Commande enregistrée !
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleOrder(product.name)}
                          className="btn-primary w-full !py-2.5"
                        >
                          <ShoppingCart className="h-4 w-4" />
                          Commander
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mx-auto mt-12 flex max-w-2xl items-start gap-3 rounded-2xl border border-primary-200 bg-primary-50 p-5 text-sm text-primary-900">
            <p>
              <strong>Bon à savoir :</strong> aucune commande envoyée depuis ce site de démonstration
              n’est payée en ligne. Le règlement se fait directement à l’accueil du studio.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
