import { useState } from 'react';
import { AboutStorySection } from '../components/home/AboutStorySection';
import { ContactCtaBand } from '../components/home/ContactCtaBand';
import { FeaturedProduceSection } from '../components/home/FeaturedProduceSection';
import { HeroSection } from '../components/home/HeroSection';
import { SectorsSection } from '../components/home/SectorsSection';
import { WholesaleProcessSection } from '../components/home/WholesaleProcessSection';
import {
  ProduceDetailModal,
  type OriginRect,
} from '../components/produce/ProduceDetailModal';
import type { ProduceItem } from '../data/produce';

export function HomePage() {
  const [selected, setSelected] = useState<{
    item: ProduceItem;
    originRect: OriginRect;
  } | null>(null);

  const handleInspect = (item: ProduceItem, originRect: OriginRect) => {
    setSelected({ item, originRect });
  };

  return (
    <main>
      <HeroSection />

      <AboutStorySection />

      <FeaturedProduceSection
        selectedId={selected?.item.id}
        modalOpen={Boolean(selected)}
        onInspectItem={handleInspect}
      />

      <SectorsSection />

      <WholesaleProcessSection />

      <ContactCtaBand />

      <ProduceDetailModal
        item={selected?.item ?? null}
        originRect={selected?.originRect ?? null}
        onClose={() => setSelected(null)}
      />
    </main>
  );
}
