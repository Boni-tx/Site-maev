/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800 antialiased font-nunito selection:bg-maev-rosa-choque/25 selection:text-maev-rosa-choque overflow-x-hidden">
      {/* Structural Headers and Layout sections */}
      <Header />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
      </main>

      <Footer />
    </div>
  );
}
