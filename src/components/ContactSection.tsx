import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Send, Phone, Mail, MapPin, Clock, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const { ref, isVisible } = useScrollReveal(0.1);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    privacy: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: 'Wiadomość wysłana!',
      description: 'Dziękujemy za kontakt. Odpowiemy najszybciej jak to możliwe.',
    });

    setFormData({
      name: '',
      phone: '',
      email: '',
      message: '',
      privacy: false,
    });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-32 bg-navy relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="hidden md:block absolute top-0 left-1/2 w-64 lg:w-96 h-64 lg:h-96 bg-gold/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="hidden md:block absolute bottom-0 right-0 w-48 lg:w-72 h-48 lg:h-72 bg-gold/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-gold/10 text-gold text-xs sm:text-sm font-medium tracking-wider uppercase rounded-full mb-3 sm:mb-4"
          >
            Kontakt
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary-foreground font-bold mb-4 sm:mb-6"
          >
            Skontaktuj się z nami
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isVisible ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 sm:w-24 h-1 bg-gold mx-auto rounded-full"
          />
        </div>

        {/* Quick Contact for Mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:hidden mb-8 grid grid-cols-2 gap-3"
        >
          <a
            href="tel:+48604183261"
            className="flex items-center justify-center gap-2 px-4 py-3 bg-gold text-navy font-semibold rounded-lg text-sm"
          >
            <Phone className="w-4 h-4" />
            Zadzwoń
          </a>
          <a
            href="mailto:biuro@warszawskakancelaria.com"
            className="flex items-center justify-center gap-2 px-4 py-3 bg-navy-light border border-gold/30 text-primary-foreground rounded-lg text-sm"
          >
            <Mail className="w-4 h-4 text-gold" />
            Email
          </a>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label htmlFor="name" className="block text-primary-foreground/80 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                  Imię i nazwisko *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-navy-light border border-gold/30 text-primary-foreground px-4 sm:px-6 py-3 sm:py-4 rounded-lg focus:outline-none focus:border-gold transition-colors duration-300 text-sm sm:text-base"
                  placeholder="Jan Kowalski"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-primary-foreground/80 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                  Numer telefonu
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-navy-light border border-gold/30 text-primary-foreground px-4 sm:px-6 py-3 sm:py-4 rounded-lg focus:outline-none focus:border-gold transition-colors duration-300 text-sm sm:text-base"
                  placeholder="+48 123 456 789"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-primary-foreground/80 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-navy-light border border-gold/30 text-primary-foreground px-4 sm:px-6 py-3 sm:py-4 rounded-lg focus:outline-none focus:border-gold transition-colors duration-300 text-sm sm:text-base"
                  placeholder="jan.kowalski@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-primary-foreground/80 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                  Treść wiadomości *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-navy-light border border-gold/30 text-primary-foreground px-4 sm:px-6 py-3 sm:py-4 rounded-lg focus:outline-none focus:border-gold transition-colors duration-300 resize-none text-sm sm:text-base"
                  placeholder="Opisz swoją sprawę..."
                />
              </div>

              <div className="flex items-start gap-3">
                <div className="relative mt-0.5">
                  <input
                    type="checkbox"
                    id="privacy"
                    name="privacy"
                    required
                    checked={formData.privacy}
                    onChange={(e) => setFormData((prev) => ({ ...prev, privacy: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div
                    onClick={() => setFormData((prev) => ({ ...prev, privacy: !prev.privacy }))}
                    className="w-5 h-5 border-2 border-gold/50 rounded flex items-center justify-center cursor-pointer peer-checked:bg-gold peer-checked:border-gold transition-all duration-300"
                  >
                    {formData.privacy && <Check className="w-3 h-3 text-navy" />}
                  </div>
                </div>
                <label htmlFor="privacy" className="text-xs sm:text-sm text-primary-foreground/60 cursor-pointer leading-relaxed">
                  Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z{' '}
                  <a href="#" className="text-gold hover:underline">
                    Polityką Prywatności
                  </a>{' '}
                  *
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full group inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gold hover:bg-gold-light text-navy font-semibold rounded-lg transition-all duration-300 shadow-gold hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                    Wysyłanie...
                  </>
                ) : (
                  <>
                    Wyślij wiadomość
                    <Send className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-primary-foreground font-semibold mb-4 sm:mb-6">
                Kancelaria Radcy Prawnego Piotr Stosio
              </h3>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold/10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-primary-foreground font-medium text-sm sm:text-base">Adres</p>
                    <p className="text-primary-foreground/60 text-sm sm:text-base">
                      Aleja Prymasa Tysiąclecia 145/149 lok. 95
                      <br />
                      01-424 Warszawa
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold/10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-primary-foreground font-medium text-sm sm:text-base">Email</p>
                    <a
                      href="mailto:biuro@warszawskakancelaria.com"
                      className="text-gold hover:underline text-sm sm:text-base break-all"
                    >
                      biuro@warszawskakancelaria.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold/10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-primary-foreground font-medium text-sm sm:text-base">Telefon</p>
                    <a href="tel:+48604183261" className="text-gold hover:underline text-sm sm:text-base">
                      604 183 261
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold/10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-primary-foreground font-medium text-sm sm:text-base">Godziny pracy</p>
                    <p className="text-primary-foreground/60 text-sm sm:text-base">
                      8:00 – 19:00
                      <br />
                      Spotkania po wcześniejszym umówieniu
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-navy-light rounded-xl sm:rounded-2xl border border-gold/20">
              <p className="text-primary-foreground/80 text-xs sm:text-sm">
                <span className="font-medium">NIP:</span> 825 211 07 32
              </p>
            </div>

            {/* Map Placeholder */}
            <div className="h-48 sm:h-64 bg-navy-light rounded-xl sm:rounded-2xl border border-gold/20 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2442.8456!2d20.9345!3d52.2297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDEzJzQ3LjAiTiAyMMKwNTYnMDQuMiJF!5e0!3m2!1sen!2spl!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
