import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

const blogPosts = [
  {
    title: 'Jak dochodzić odszkodowania od dewelopera za opóźnienie w oddaniu lokalu?',
    excerpt: 'Opóźnienie w oddaniu lokalu przez dewelopera to częsty problem, z którym borykają się nabywcy mieszkań. Dowiedz się, jakie kroki podjąć.',
    date: '2024-01-15',
    readTime: '5 min',
  },
  {
    title: 'Upadłość konsumencka – co warto wiedzieć przed złożeniem wniosku?',
    excerpt: 'Upadłość konsumencka to szansa na nowy początek dla osób zadłużonych. Poznaj najważniejsze informacje przed podjęciem decyzji.',
    date: '2024-01-10',
    readTime: '7 min',
  },
  {
    title: 'Odszkodowanie za wypadek drogowy – krok po kroku',
    excerpt: 'Po wypadku drogowym przysługują Ci określone świadczenia. Sprawdź, jak skutecznie dochodzić swoich praw.',
    date: '2024-01-05',
    readTime: '6 min',
  },
  {
    title: 'Wady budowlane – jak skutecznie reklamować u dewelopera?',
    excerpt: 'Wykryłeś wady w nowo zakupionym mieszkaniu? Poznaj procedurę reklamacyjną i swoje prawa jako nabywca.',
    date: '2023-12-28',
    readTime: '8 min',
  },
  {
    title: 'Windykacja należności – od wezwania do zapłaty do egzekucji',
    excerpt: 'Kompleksowy przewodnik po procesie windykacji należności. Od polubownego rozwiązania po postępowanie sądowe.',
    date: '2023-12-20',
    readTime: '10 min',
  },
  {
    title: 'Orzeczenie o niepełnosprawności – jak się odwołać?',
    excerpt: 'Nie zgadzasz się z orzeczeniem o niepełnosprawności? Poznaj procedurę odwoławczą i swoje prawa.',
    date: '2023-12-15',
    readTime: '5 min',
  },
  {
    title: 'Rękojmia za wady rzeczy sprzedanej – praktyczny poradnik',
    excerpt: 'Korzystanie z rękojmi to podstawowe prawo konsumenta. Dowiedz się, jak skutecznie z niego korzystać.',
    date: '2023-12-10',
    readTime: '7 min',
  },
  {
    title: 'Kary umowne w umowach deweloperskich',
    excerpt: 'Analiza prawna kar umownych w umowach deweloperskich. Kiedy możesz domagać się ich zapłaty?',
    date: '2023-12-05',
    readTime: '6 min',
  },
  {
    title: 'Odszkodowanie za upadek na chodniku zimą',
    excerpt: 'Poślizgnąłeś się na oblodzonym chodniku? Sprawdź, kto ponosi odpowiedzialność i jak dochodzić odszkodowania.',
    date: '2023-12-01',
    readTime: '5 min',
  },
  {
    title: 'Wypadek przy pracy – odszkodowanie od pracodawcy',
    excerpt: 'Wypadek przy pracy może uprawniać do odszkodowania. Poznaj swoje prawa i procedurę dochodzenia roszczeń.',
    date: '2023-11-25',
    readTime: '8 min',
  },
  {
    title: 'Jak sprawdzić umowę deweloperską przed podpisaniem?',
    excerpt: 'Przed podpisaniem umowy deweloperskiej warto dokładnie przeanalizować jej zapisy. Oto najważniejsze kwestie.',
    date: '2023-11-20',
    readTime: '9 min',
  },
  {
    title: 'Opłata rezerwacyjna – kiedy można żądać zwrotu?',
    excerpt: 'Opłata rezerwacyjna to standardowa praktyka deweloperów. Sprawdź, kiedy przysługuje Ci jej zwrot.',
    date: '2023-11-15',
    readTime: '4 min',
  },
];

const POSTS_PER_PAGE = 6;

const BlogSection = () => {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(blogPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const displayedPosts = blogPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <section id="blog" className="py-16 sm:py-20 lg:py-32 bg-cream relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="hidden md:block absolute top-20 left-20 w-48 lg:w-64 h-48 lg:h-64 bg-gold/5 rounded-full blur-3xl" />
      <div className="hidden md:block absolute bottom-20 right-20 w-32 lg:w-48 h-32 lg:h-48 bg-navy/5 rounded-full blur-2xl" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-navy/5 text-navy text-xs sm:text-sm font-medium tracking-wider uppercase rounded-full mb-3 sm:mb-4"
          >
            Blog
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-navy font-bold mb-4 sm:mb-6"
          >
            Najnowsze wpisy
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isVisible ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 sm:w-24 h-1 bg-gold mx-auto rounded-full"
          />
        </div>

        {/* Blog Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
          {displayedPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * (index + 1) }}
              className="group bg-card rounded-xl sm:rounded-2xl shadow-premium hover:shadow-premium-lg transition-all duration-500 hover:-translate-y-2 border border-border/50 overflow-hidden"
            >
              <div className="p-5 sm:p-6 lg:p-8">
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                  <span className="flex items-center gap-1 sm:gap-1.5">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-gold" />
                    {new Date(post.date).toLocaleDateString('pl-PL', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1 sm:gap-1.5">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-gold" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="font-serif text-base sm:text-lg font-semibold text-navy mb-2 sm:mb-3 group-hover:text-gold transition-colors duration-300 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 line-clamp-2 sm:line-clamp-3">
                  {post.excerpt}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 sm:gap-2 text-gold text-xs sm:text-sm font-medium group-hover:gap-2 sm:group-hover:gap-3 transition-all duration-300"
                >
                  Czytaj więcej
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Pagination */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center items-center gap-1.5 sm:gap-2"
        >
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                currentPage === page
                  ? 'bg-gold text-navy shadow-gold'
                  : 'bg-card text-navy hover:bg-gold/20 border border-border'
              }`}
            >
              {page}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
