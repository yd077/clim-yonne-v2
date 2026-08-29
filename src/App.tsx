/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import TrustBanner from './components/TrustBanner';
import Hero from './components/Hero';
import Services from './components/Services';
import Targets from './components/Targets';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import { Wind } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-cyan-100 selection:text-cyan-900 text-slate-900 font-sans">
      <TrustBanner />
      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <Targets />
        <Gallery />
        <Reviews />
        <Contact />
      </main>

      <footer className="bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-8 border-b border-slate-800 pb-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2.5 rounded-xl">
                  <Wind className="h-6 w-6 text-white" />
                </div>
                <span className="font-bold text-xl text-white tracking-tight">Clim'Yonne <span className="text-cyan-400 font-light">Tech</span></span>
              </div>
              <p className="text-slate-400 text-sm max-w-sm">
                Spécialistes certifiés RGE pour l'installation, le dépannage et l'entretien de systèmes de climatisation et pompes à chaleur.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Zones d'intervention (89)</h4>
              <ul className="text-slate-400 text-sm space-y-2">
                <li>• Auxerre et agglomération</li>
                <li>• Sens et nord de l'Yonne</li>
                <li>• Joigny, Migennes, Saint-Florentin</li>
                <li>• Avallon, Tonnerre, Chablis</li>
                <li>• Intervention dans tout le département</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Liens rapides</h4>
              <ul className="text-slate-400 text-sm space-y-2 flex flex-col">
                <a href="#services" className="hover:text-cyan-400 transition-colors w-fit">Nos prestations</a>
                <a href="#galerie" className="hover:text-cyan-400 transition-colors w-fit">Nos réalisations</a>
                <a href="#contact" className="hover:text-cyan-400 transition-colors w-fit">Demande de devis</a>
                <a href="#contact" className="hover:text-cyan-400 transition-colors w-fit text-orange-400">Dépannage Urgent 7j/7</a>
              </ul>
            </div>
          </div>
          
          <p className="text-slate-500 text-sm text-center">
            © {new Date().getFullYear()} Clim'Yonne Tech. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}

