import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ExternalLink, Newspaper, Rss, MessageSquare } from 'lucide-react';

const mediaItems = [
  {
    icon: Newspaper,
    title: 'Gazeta Prawna',
    description: 'Komentarz nt. obowiązku ubezpieczenia pojazdu',
    link: '#',
  },
  {
    icon: Rss,
    title: 'Blog odszkodowanieoddewelopera.pl',
    description: 'Nowe wpisy na blogu dotyczące sporów z deweloperami',
    link: '#',
  },
  {
    icon: MessageSquare,
    title: 'Money.pl',
    description: 'Komentarz dla money.pl o samowoli budowlanej',
    link: '#',
  },
];

const MediaComments = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-16 sm:py-20 lg:py-32 bg-navy relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="hidden md:block absolute top-0 right-0 w-48 lg:w-72 h-48 lg:h-72 bg-gold/5 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="hidden md:block absolute bottom-0 left-0 w-64 lg:w-96 h-64 lg:h-96 bg-gold/5 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-gold/10 text-gold text-xs sm:text-sm font-medium tracking-wider uppercase rounded-full mb-3 sm:mb-4"
          >
            Ekspert
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary-foreground font-bold mb-4 sm:mb-6"
          >
            Moje komentarze w mediach
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isVisible ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 sm:w-24 h-1 bg-gold mx-auto rounded-full"
          />
        </div>

        {/* Media Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {mediaItems.map((item, index) => (
            <motion.a
              key={item.title}
              href={item.link}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="group bg-navy-light p-5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border border-gold/20 hover:border-gold/50 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gold/10 group-hover:bg-gold/20 rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6 transition-colors duration-300">
                <item.icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-gold" />
              </div>
              <h3 className="font-serif text-base sm:text-lg lg:text-xl font-semibold text-primary-foreground mb-2 sm:mb-3 group-hover:text-gold transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-primary-foreground/60 mb-4 sm:mb-6 text-sm sm:text-base">{item.description}</p>
              <span className="inline-flex items-center gap-1.5 sm:gap-2 text-gold text-xs sm:text-sm font-medium">
                Czytaj więcej
                <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MediaComments;
