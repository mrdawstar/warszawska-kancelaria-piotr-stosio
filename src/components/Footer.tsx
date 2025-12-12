import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

const footerLinks = [
  { label: 'Strona główna', href: '#home' },
  { label: 'O mnie', href: '#about' },
  { label: 'Wygrane sprawy', href: '#trusted' },
  { label: 'Kontakt', href: '#contact' },
  { label: 'Wzory odwołań', href: '#' },
  { label: 'Polityka prywatności', href: '#' },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy relative overflow-hidden">
      {/* CTA Banner */}
      <div className="bg-gold py-4 sm:py-6 lg:py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-navy font-serif text-sm sm:text-base md:text-lg lg:text-xl font-semibold leading-relaxed">
            Pomogę Ci uzyskać zadośćuczynienie i odszkodowanie —{' '}
            <a href="#contact" className="underline hover:no-underline whitespace-nowrap">
              BEZPŁATNE SPRAWDZENIE SPRAWY
            </a>
          </p>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-10 sm:py-12 lg:py-16 border-t border-gold/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {/* Logo & Info */}
            <div className="sm:col-span-2">
              <div className="mb-4 sm:mb-6">
                <h3 className="font-serif text-lg sm:text-xl text-primary-foreground font-semibold mb-1">
                  Kancelaria Radcy Prawnego
                </h3>
                <p className="text-gold text-xs sm:text-sm font-medium tracking-widest">PIOTR STOSIO</p>
              </div>
              <p className="text-primary-foreground/60 mb-4 sm:mb-6 max-w-md leading-relaxed text-sm sm:text-base">
                Profesjonalna obsługa prawna na najwyższym poziomie. Doświadczenie, zaangażowanie i
                indywidualne podejście do każdej sprawy.
              </p>
              <div className="space-y-2 sm:space-y-3">
                <a
                  href="mailto:biuro@warszawskakancelaria.com"
                  className="flex items-center gap-2 sm:gap-3 text-primary-foreground/60 hover:text-gold transition-colors duration-300 text-sm sm:text-base"
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-gold flex-shrink-0" />
                  <span className="break-all">biuro@warszawskakancelaria.com</span>
                </a>
                <a
                  href="tel:+48604183261"
                  className="flex items-center gap-2 sm:gap-3 text-primary-foreground/60 hover:text-gold transition-colors duration-300 text-sm sm:text-base"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-gold flex-shrink-0" />
                  604 183 261
                </a>
                <div className="flex items-start gap-2 sm:gap-3 text-primary-foreground/60 text-sm sm:text-base">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span>
                    Aleja Prymasa Tysiąclecia 145/149 lok. 95
                    <br />
                    01-424 Warszawa
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-serif text-base sm:text-lg text-primary-foreground font-semibold mb-4 sm:mb-6">
                Szybkie linki
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-primary-foreground/60 hover:text-gold transition-colors duration-300 text-sm sm:text-base"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Working Hours */}
            <div>
              <h4 className="font-serif text-base sm:text-lg text-primary-foreground font-semibold mb-4 sm:mb-6">
                Godziny pracy
              </h4>
              <ul className="space-y-2 sm:space-y-3 text-primary-foreground/60 text-sm sm:text-base">
                <li className="flex justify-between gap-2">
                  <span>Pon. - Pt.</span>
                  <span className="text-gold">8:00 - 19:00</span>
                </li>
                <li className="flex justify-between gap-2">
                  <span>Sobota</span>
                  <span className="text-gold">Po umówieniu</span>
                </li>
                <li className="flex justify-between gap-2">
                  <span>Niedziela</span>
                  <span className="text-gold">Zamknięte</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="py-4 sm:py-6 border-t border-gold/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/40 text-xs sm:text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Kancelaria Radcy Prawnego Piotr Stosio. Wszelkie prawa
              zastrzeżone.
            </p>
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-primary-foreground/60 hover:text-gold transition-colors duration-300"
            >
              <span className="text-xs sm:text-sm">Powrót na górę</span>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gold/10 group-hover:bg-gold/20 rounded-full flex items-center justify-center transition-colors duration-300">
                <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
