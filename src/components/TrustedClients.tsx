import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';

// Import wszystkich obrazków z folderu assets
import img1 from '@/assets/1w.jpg';
import img2 from '@/assets/2w.png';
import img3 from '@/assets/3w.jpg';
import img4 from '@/assets/4w.webp';
import img5 from '@/assets/5w.webp';
import img6 from '@/assets/6w.png';
import img7 from '@/assets/7w.jpg';
import img8 from '@/assets/8w.png';
import img9 from '@/assets/9w.png';
import img10 from '@/assets/10w.jpg';
import img11 from '@/assets/11w.png';
import img12 from '@/assets/12w.jpg';
import img13 from '@/assets/13w.jpg';

const clients = [
  { name: 'SAIN Budownictwo', industry: 'branża budowlana', img: img1 },
  { name: 'WojTECH', industry: 'branża kreatywna', img: img2 },
  { name: 'Żłobek Pod Chmurką', industry: 'placówka oświatowa', img: img3 },
  { name: 'XPerience Poland', industry: 'branża turystyczna', img: img4 },
  { name: 'Neures Polska', industry: 'branża medyczna', img: img5 },
  { name: 'Mała Akademia', industry: 'oświata', img: img6 },
  { name: 'Proscenium Media', industry: 'medialna', img: img7 },
  { name: 'KRES Architekci', industry: 'architektoniczna', img: img8 },
  { name: 'Senior Care', industry: 'branża medyczna', img: img9 },
  { name: 'Stolica Futbolu', industry: 'sportowo–medialna', img: img10 },
  { name: 'RockSeo', industry: 'branża marketingowa', img: img11 },
  { name: 'Fortis Group', industry: 'branża rekrutacyjna', img: img12 },
  { name: 'KS Gocław', industry: 'branża sportowa', img: img13 },
];

const hashtags = ['#odpowiedzialność', '#zaangażowanie', '#rzetelność', '#uczciwość'];

const TrustedClients = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="trusted" className="py-16 sm:py-20 lg:py-32 bg-cream relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="hidden md:block absolute top-20 right-20 w-48 lg:w-64 h-48 lg:h-64 bg-gold/5 rounded-full blur-3xl" />
      <div className="hidden md:block absolute bottom-20 left-20 w-32 lg:w-48 h-32 lg:h-48 bg-navy/5 rounded-full blur-2xl" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-navy/5 text-navy text-xs sm:text-sm font-medium tracking-wider uppercase rounded-full mb-3 sm:mb-4"
          >
            Zaufanie
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-navy font-bold mb-4 sm:mb-6"
          >
            Zaufali Mi
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isVisible ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 sm:w-24 h-1 bg-gold mx-auto rounded-full"
          />
        </div>

        {/* Pierwsze 10 fiszek w normalnym gridzie */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 mb-4 sm:mb-6">
          {clients.slice(0, 10).map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.03 * index }}
              className="group bg-card p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-premium hover:shadow-premium-lg transition-all duration-500 hover:-translate-y-1 border border-border/50 text-center"
            >
              <div className="mb-3 sm:mb-4 w-full h-16 sm:h-20 flex items-center justify-center">
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={client.img}
                    alt={`Logo ${client.name}`}
                    className="max-w-full max-h-full object-contain object-center p-1"
                    loading={index < 4 ? "eager" : "lazy"}
                  />
                </div>
              </div>
              <h3 className="font-semibold text-navy text-xs sm:text-sm mb-0.5 sm:mb-1 group-hover:text-gold transition-colors duration-300 line-clamp-2">
                {client.name}
              </h3>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-auto">
                {client.industry}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Ostatnie 3 fiszki - wyśrodkowane osobno */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full max-w-4xl mx-auto">
            {clients.slice(10).map((client, index) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.03 * (index + 10) }}
                className="group bg-card p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-premium hover:shadow-premium-lg transition-all duration-500 hover:-translate-y-1 border border-border/50 text-center"
              >
                <div className="mb-3 sm:mb-4 w-full h-16 sm:h-20 flex items-center justify-center">
                  <div className="relative w-full h-full flex items-center justify-center">
                    <img
                      src={client.img}
                      alt={`Logo ${client.name}`}
                      className="max-w-full max-h-full object-contain object-center p-1"
                      loading="lazy"
                    />
                  </div>
                </div>
                <h3 className="font-semibold text-navy text-xs sm:text-sm mb-0.5 sm:mb-1 group-hover:text-gold transition-colors duration-300 line-clamp-2">
                  {client.name}
                </h3>
                <p className="text-[10px] sm:text-xs text-muted-foreground mt-auto">
                  {client.industry}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hashtags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8 sm:mt-12"
        >
          {hashtags.map((tag, index) => (
            <span
              key={tag}
              className="px-4 sm:px-6 py-2 sm:py-2.5 bg-navy text-white font-medium rounded-full text-xs sm:text-sm tracking-wide shadow-2xl shadow-blue-900/30 hover:shadow-[0_10px_30px_-5px_rgba(0,0,0,0.5),0_0_25px_-10px_rgba(255,255,255,0.3)] transition-all duration-500 hover:-translate-y-1 cursor-default relative overflow-hidden group"
            >
              {/* Efekt przesuwającego się białego światła */}
              <motion.span 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: "-100%" }}
                animate={{ x: "200%" }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                  ease: "easeInOut"
                }}
              />
              
              <span className="relative z-10">
                {tag}
              </span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedClients;