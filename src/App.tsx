import { AnnouncementBar } from './components/AnnouncementBar';
import { CollectionSection } from './components/CollectionSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PackagingSection } from './components/PackagingSection';
import { StorySection } from './components/StorySection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-espresso">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <Hero />
        <StorySection />
        <CollectionSection />
        <PackagingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
