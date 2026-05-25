// app/page.tsx
'use client';
import SmallPart from '../components/smallpart';
import CTA from '../components/cta';
import Testimonials from '../components/Testimonials';
import Features from '../components/features';
import Hero from '../components/hero';
export default function Home() {
  return (
    <div>
      <Hero />
      <Features />
      <Testimonials />
      <CTA />
      <SmallPart />
    </div>
  );
}




