import { motion } from 'motion/react';
import { ArrowRight, PhoneCall, Star, ShieldCheck, Award } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://cdn.prod.website-files.com/682318ab21ef86130bd97a00/68e637a07eca3d7987d7b050_climatisation-reversible-recente-telecommande-1024x614.jpg" 
          alt="Confort thermique dans un salon moderne" 
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay sombre/bleuté */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {/* H1 */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase leading-[1.15] sm:leading-[1.1]">
            Votre expert climatisation dans l'Yonne, installation et dépannage en 2h.
          </h1>
          
          {/* H2 */}
          <p className="mt-4 sm:mt-6 text-base sm:text-xl text-slate-200 font-light max-w-2xl leading-relaxed">
            Artisans certifiés RGE. Devis gratuit et sans engagement pour tous vos projets de confort thermique.
          </p>

          {/* Dual-CTA */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-4 text-sm sm:text-base font-bold rounded-lg text-white bg-orange-500 hover:bg-orange-600 transition-colors uppercase tracking-wider shadow-lg shadow-orange-500/30 whitespace-nowrap"
            >
              Demander mon devis en 2 min
              <ArrowRight className="ml-2 h-5 w-5 shrink-0" />
            </a>
            <a 
              href="tel:0386123456" 
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-4 text-sm sm:text-base font-bold rounded-lg text-white bg-transparent border-2 border-white hover:bg-white/10 transition-colors uppercase tracking-wider whitespace-nowrap"
            >
              <PhoneCall className="mr-2 h-5 w-5 shrink-0" />
              Urgence Dépannage : 03 86 12 34 56
            </a>
          </div>

          {/* Micro-badges de confiance */}
          <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-white/20 flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="flex text-amber-400">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <span className="text-white font-medium text-sm">Note Google 4.9/5 (120 avis)</span>
            </div>
            
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-cyan-400" />
              <span className="text-white font-medium text-sm">Garantie Décennale</span>
            </div>

            <div className="flex items-center gap-2">
              <Award className="w-6 h-6 text-cyan-400" />
              <span className="text-white font-medium text-sm">Artisan Certifié RGE</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
