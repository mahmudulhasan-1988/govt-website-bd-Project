import React from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSlider } from '../components/home/HeroSlider';
import { TravelAdvisoryTicker } from '../components/home/TravelAdvisoryTicker';
import { FamousPlacesGrid } from '../components/home/FamousPlacesGrid';
import { PlacesToGo } from '../components/home/PlacesToGo';
import { StatsSection } from '../components/home/StatsSection';
import { EventsPreview } from '../components/home/EventsPreview';
import { Newsletter } from '../components/home/Newsletter';

export function Home() {
  return (
    <>
      <Helmet>
        <title>Government Tourism Portal — Discover Wonders & Heritage</title>
        <meta
          name="description"
          content="Official tourism portal for world-class destinations, sea beaches, mangrove forests, tea valleys, and rich cultural festivals."
        />
      </Helmet>

      <main className="overflow-hidden">
        <HeroSlider />
        <TravelAdvisoryTicker />
        <FamousPlacesGrid />
        <PlacesToGo />
        <StatsSection />
        <EventsPreview />
        <Newsletter />
      </main>
    </>
  );
}
