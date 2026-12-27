import { useArchive } from "../services/data";
import {
  Hero,
  FeaturedNews,
  AboutSection,
  CategorySection,
  EventsSection,
  ExploreSection,
} from "../components/HomeSections";
import { Contact } from "../components/Footer";

export default function Home() {
  const archive = useArchive();
  return (
    <>
      <Hero />
      <FeaturedNews request={archive} />
      <AboutSection />
      <CategorySection items={archive.data} />
      <EventsSection items={archive.data} />
      <ExploreSection items={archive.data} />
      <Contact />
    </>
  );
}
