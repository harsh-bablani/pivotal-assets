import React, { useEffect } from 'react';
import Journey from '../components/Journey.jsx';
import Explorer from '../components/Explorer.jsx';
import { Marquee, Markets, Services, Bleed, Why, Tools, Lifestyle, Stats, Testimonials, Contact } from '../components/Sections.jsx';

export default function Home() {
  useEffect(() => {
    document.title = 'Pivotal Assets – Luxury Real Estate in Gurgaon & Delhi NCR';
    if (window.location.hash) setTimeout(() => { const el = document.querySelector(window.location.hash); if (el) el.scrollIntoView(); }, 600);
  }, []);
  return (
    <main>
      <Journey />
      <Marquee />
      <Explorer />
      <Markets />
      <Bleed video="night" kicker="Pivotal Assets" title="Built for those who expect more from life."
        text="Building an empire means every real estate choice counts. We supply the resources, wisdom, and honesty to keep those moves sharp, fruitful, and set for tomorrow." />
      <Services />
      <Why />
      <Tools />
      <Lifestyle />
      <Stats />
      <Testimonials />
      <Contact />
    </main>
  );
}
