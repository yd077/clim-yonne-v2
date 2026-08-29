import { motion } from 'motion/react';
import { Settings, Shield, Snowflake, PhoneCall, PenTool, CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: 'Installation & Étude',
    description: 'Pose de pompes à chaleur air/air et air/eau. Climatisation gainable invisible ou murale design (monosplit, multisplit).',
    icon: Snowflake,
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
    border: 'border-cyan-200',
    bullets: ['Bilan thermique gratuit', 'Matériel de grandes marques (Daikin, Mitsubishi)', 'Sans dégât apparent (gainable)']
  },
  {
    title: 'Maintenance & Entretien',
    description: 'Contrats d\'entretien périodiques obligatoires pour garantir la pureté de l\'air, éviter les fuites et optimiser le rendement.',
    icon: Shield,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    bullets: ['Nettoyage des filtres anti-bactériens', 'Vérification de l\'étanchéité des fluides', 'Prolongation de la durée de vie']
  },
  {
    title: 'Dépannage d\'Urgence',
    description: 'Votre système est à l\'arrêt en pleine canicule ou plein hiver ? Notre équipe technique intervient rapidement sur tout le 89.',
    icon: PhoneCall,
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-300',
    bullets: ['Intervention 24h/24 et 7j/7', 'Diagnostic de panne immédiat', 'Réparation toutes marques'],
    urgent: true
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-widest text-cyan-600 uppercase mb-3 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-cyan-600"></span>
            Le triptyque de notre expertise
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight max-w-2xl">
            Installation, Maintenance et Dépannage
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-white rounded-3xl p-6 sm:p-8 border-2 ${service.border} shadow-sm hover:shadow-lg transition-shadow relative flex flex-col`}
              >
                {service.urgent && (
                  <div className="absolute top-0 right-4 sm:right-8 -translate-y-1/2 bg-rose-500 text-white text-[10px] sm:text-xs font-black uppercase tracking-wider py-1 sm:py-1.5 px-3 sm:px-4 rounded-full shadow-md animate-bounce">
                    Priorité Absolue
                  </div>
                )}
                <div className={`w-16 h-16 ${service.bg} rounded-2xl flex items-center justify-center mb-6 ${service.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 font-medium leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {service.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-700 font-medium text-sm">
                      <CheckCircle2 className={`w-5 h-5 flex-shrink-0 ${service.color}`} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {service.urgent ? (
                  <a href="tel:0386123456" className="w-full text-center bg-rose-600 text-white font-bold py-4 rounded-xl hover:bg-rose-700 transition-colors shadow-md">
                    Appeler le 03 86 12 34 56
                  </a>
                ) : (
                  <a href="#contact" className="w-full text-center bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-colors shadow-md">
                    Demander un devis
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
