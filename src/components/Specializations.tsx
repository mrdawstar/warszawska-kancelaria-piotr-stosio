import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Scale, Briefcase, Building2, Wallet, FileWarning, Heart } from 'lucide-react';

const specializations = [
  {
    icon: Scale,
    title: 'Spory sądowe',
    description:
      'Zajmuję się prowadzeniem postępowań sądowych, poczynając od złożenia pozwu aż po jego zakończenie w drugiej instancji. Najczęściej są to spory odszkodowawcze, gospodarcze i związane z rękojmią za wady rzeczy sprzedanej.',
  },
  {
    icon: Heart,
    title: 'Odszkodowania',
    description:
      'Prowadziłem setki, a może nawet tysiące spraw odszkodowawczych. Reprezentuję poszkodowanych i ubezpieczonych. Zajmuję się wypadkami drogowymi, upadkami na chodniku, wypadkami przy pracy, na basenie, w gospodarstwie rolnym i wieloma innymi.',
  },
  {
    icon: Building2,
    title: 'Spory z deweloperami',
    description:
      'Prowadzę spory z deweloperami dotyczące wad budowy oraz opóźnień w oddaniu lokalu. Dochodzę zapłaty kar umownych oraz zwrotu opłat rezerwacyjnych. Analizuję i sprawdzam umowy deweloperskie i rezerwacyjne.',
  },
  {
    icon: Wallet,
    title: 'Upadłość konsumencka',
    description:
      'Pomagam w przygotowaniu dokumentacji, prowadzeniu postępowania sądowego i okresie po jego zakończeniu.',
  },
  {
    icon: Briefcase,
    title: 'Windykacja',
    description:
      'Pomagam w odzyskiwaniu należności na etapie przedsądowym, sądowym i egzekucyjnym. Prowadzę negocjacje.',
  },
  {
    icon: FileWarning,
    title: 'Orzeczenia o niepełnosprawności',
    description:
      'Zajmuję się odwołaniami od orzeczeń o niepełnosprawności i reprezentuję klientów na etapie sądowym.',
  },
];

const Specializations = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="specializations" className="py-16 sm:py-20 lg:py-32 bg-cream relative overflow-hidden">
      {/* Decorative Elements - hidden on mobile */}
      <div className="hidden md:block absolute top-0 left-0 w-64 lg:w-96 h-64 lg:h-96 bg-navy/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="hidden md:block absolute bottom-0 right-0 w-48 lg:w-72 h-48 lg:h-72 bg-gold/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-navy/5 text-navy text-xs sm:text-sm font-medium tracking-wider uppercase rounded-full mb-3 sm:mb-4"
          >
            Ekspertyza
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-navy font-bold mb-4 sm:mb-6"
          >
            Moje Specjalizacje
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isVisible ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 sm:w-24 h-1 bg-gold mx-auto rounded-full"
          />
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {specializations.map((spec, index) => (
            <motion.div
              key={spec.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * (index + 1) }}
              className="group bg-card p-5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-premium hover:shadow-premium-lg transition-all duration-500 hover:-translate-y-2 border border-border/50"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-navy/5 group-hover:bg-gold/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6 transition-colors duration-300">
                <spec.icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-navy group-hover:text-gold transition-colors duration-300" />
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-navy mb-2 sm:mb-4 group-hover:text-gold transition-colors duration-300">
                {spec.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{spec.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specializations;
