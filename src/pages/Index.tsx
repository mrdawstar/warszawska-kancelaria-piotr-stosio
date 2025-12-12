import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Specializations from '@/components/Specializations';
import AboutSection from '@/components/AboutSection';
import TrustedClients from '@/components/TrustedClients';
import MediaComments from '@/components/MediaComments';
import BlogSection from '@/components/BlogSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Specializations />
        <AboutSection />
        <TrustedClients />
        <MediaComments />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
