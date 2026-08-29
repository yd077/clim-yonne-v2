import { motion } from 'motion/react';
import { Home, Building2, Check } from 'lucide-react';

export default function Targets() {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-cyan-600 uppercase mb-3">
            Des solutions adaptées
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Particuliers ou Professionnels
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Particuliers */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/60 shadow-sm flex flex-col"
          >
            <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center mb-6">
              <Home className="w-8 h-8 text-cyan-600" />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4">Pour les particuliers</h4>
            <p className="text-slate-500 mb-8 flex-grow">
              Faites de votre logement un havre de paix. Nous privilégions le silence de fonctionnement, le design ultra-discret (climatisation gainable, consoles murales design) et les économies d'énergie pour votre maison ou appartement.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-slate-700 font-medium">
                <Check className="text-emerald-500 w-5 h-5 flex-shrink-0" /> Intégration invisible (Gainable)
              </li>
              <li className="flex items-center gap-3 text-slate-700 font-medium">
                <Check className="text-emerald-500 w-5 h-5 flex-shrink-0" /> Appareils ultra-silencieux (19 dB)
              </li>
              <li className="flex items-center gap-3 text-slate-700 font-medium">
                <Check className="text-emerald-500 w-5 h-5 flex-shrink-0" /> Pilotage via smartphone (Wi-Fi)
              </li>
            </ul>
          </motion.div>

          {/* Professionnels */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl flex flex-col relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 relative z-10 border border-white/5">
              <Building2 className="w-8 h-8 text-cyan-400" />
            </div>
            <h4 className="text-2xl font-bold text-white mb-4 relative z-10">Pour les professionnels</h4>
            <p className="text-slate-400 mb-8 flex-grow relative z-10">
              Bureaux, commerces de bouche, hôtels, restaurants : nous savons que la continuité de votre activité est vitale. Nous déployons des systèmes robustes (VRV, Froid commercial) avec une maintenance prioritaire.
            </p>
            <ul className="space-y-4 mb-8 relative z-10">
              <li className="flex items-center gap-3 text-slate-300 font-medium">
                <Check className="text-cyan-400 w-5 h-5 flex-shrink-0" /> Haute capacité & VRV/DRV
              </li>
              <li className="flex items-center gap-3 text-slate-300 font-medium">
                <Check className="text-cyan-400 w-5 h-5 flex-shrink-0" /> Réactivité SAV prioritaire
              </li>
              <li className="flex items-center gap-3 text-slate-300 font-medium">
                <Check className="text-cyan-400 w-5 h-5 flex-shrink-0" /> Conformité stricte (ERP, normes)
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
