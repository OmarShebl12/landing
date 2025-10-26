import { CTA } from '@/components/marketing/cta';
import { Features } from '@/components/marketing/features';
import { Footer } from '@/components/marketing/footer';
import { Header } from '@/components/marketing/header';
import { Hero } from '@/components/marketing/hero';
import { HowItWorks } from '@/components/marketing/how-it-works';
import { Testimonials } from '@/components/marketing/testimonials';

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col">
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
