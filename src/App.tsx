/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContactSection } from './components/ContactSection';
import { FocusSection } from './components/FocusSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Outer Blueprint Drafting Frame */}
      <div className="flex-1 flex flex-col p-gutter-sm sm:p-gutter-md lg:p-gutter-lg">
        <div className="flex-1 flex flex-col border border-outline/40 rounded-sm">
          <Navbar />

          <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl sm:py-section flex flex-col gap-section">
            <HeroSection />
            <FocusSection />
            <ProjectsSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}
