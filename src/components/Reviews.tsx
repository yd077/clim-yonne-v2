import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Thomas M.",
    role: "Propriétaire à Auxerre",
    text: "Intervention très professionnelle pour l'installation d'une climatisation réversible dans mon salon. Le technicien a laissé le chantier impeccable. Très discret et silencieux. Je recommande.",
    rating: 5,
  },
  {
    name: "Sophie L.",
    role: "Gérante de boutique (Sens)",
    text: "En pleine canicule, notre clim est tombée en panne. L'équipe est intervenue en moins de 24h pour le dépannage. Service client au top et réactivité exceptionnelle !",
    rating: 5,
  },
  {
    name: "Marc D.",
    role: "Particulier (Joigny)",
    text: "Bons conseils sur le choix du matériel (Daikin) pour notre maison. Les économies sur la facture de chauffage cet hiver sont flagrantes. Du très bon travail.",
    rating: 5,
  }
];

export default function Reviews() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-center mb-16">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              La satisfaction de nos clients est notre priorité
            </h2>
            <p className="text-lg text-slate-500">
              Artisans certifiés dans l'Yonne, nous mettons un point d'honneur à fournir un travail soigné, de l'installation au dépannage.
            </p>
          </div>
          
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center justify-center gap-6 min-w-full md:min-w-[300px]">
            <div className="text-5xl font-black text-slate-900 tracking-tighter">4.9</div>
            <div>
              <div className="flex text-amber-400 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <div className="text-sm font-medium text-slate-500">Basé sur +150 avis clients</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-sm relative"
            >
              <div className="flex text-amber-400 mb-4">
                {[...Array(review.rating)].map((_, index) => (
                  <Star key={index} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 italic mb-6 leading-relaxed">"{review.text}"</p>
              <div>
                <div className="font-bold text-slate-900">{review.name}</div>
                <div className="text-sm text-slate-500">{review.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
