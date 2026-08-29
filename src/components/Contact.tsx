import { motion } from 'motion/react';
import { MapPin, Phone, Mail, ArrowRight, Building } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          
          {/* Contact Info (Bento box 1) */}
          <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-6 sm:p-10 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">Contactez-nous</h3>
              <p className="text-slate-400 mb-8 sm:mb-12 font-medium text-sm sm:text-base">
                Un technicien qualifié vous répondra sous 24h à 48h pour planifier une intervention ou une étude personnalisée.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-orange-500/30">
                    <Phone className="h-5 w-5 text-orange-400" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-sm font-bold uppercase tracking-wider">Urgence / Dépannage</div>
                    <a href="tel:0386123456" className="text-white font-bold text-xl hover:text-orange-400 transition-colors">03 86 12 34 56</a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                    <Mail className="h-5 w-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-sm font-bold uppercase tracking-wider">Devis / Projets</div>
                    <div className="text-white font-semibold">contact@climyonnetech.fr</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10 shrink-0">
                    <MapPin className="h-5 w-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Ancrage Local (89)</div>
                    <div className="text-white font-medium text-sm leading-relaxed">
                      Nous intervenons rapidement sur Auxerre, Sens, Joigny, Migennes, Avallon, Tonnerre, et l'ensemble du département de l'Yonne.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form (Bento box 2) */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/60 shadow-sm">
            <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6 sm:mb-8">Obtenir un devis gratuit</h4>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">Nom complet / Société *</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all font-medium"
                    placeholder="Ex: Jean Dupont"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-2">Téléphone *</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all font-medium"
                    placeholder="06 12 34 56 78"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="logement" className="block text-sm font-bold text-slate-700 mb-2">Type de bâtiment</label>
                  <div className="relative">
                    <select
                      id="logement"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all appearance-none font-medium"
                    >
                      <option>Appartement</option>
                      <option>Maison individuelle</option>
                      <option>Local commercial / Bureaux</option>
                      <option>Hôtel / Restaurant</option>
                    </select>
                    <Building className="absolute right-4 top-3.5 h-5 w-5 text-slate-400 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label htmlFor="pieces" className="block text-sm font-bold text-slate-700 mb-2">Pièces à équiper</label>
                  <select
                    id="pieces"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all appearance-none font-medium"
                  >
                    <option>1 pièce (Monosplit)</option>
                    <option>2 à 3 pièces</option>
                    <option>4 pièces et plus</option>
                    <option>Logement entier (Gainable / PAC)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2">Votre projet ou problème</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all resize-none font-medium"
                  placeholder="Décrivez votre besoin : installation neuve, remplacement, code erreur affiché..."
                />
              </div>

              <button
                type="submit"
                disabled={formStatus !== 'idle'}
                className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-600 transition-all disabled:opacity-70 shadow-lg shadow-orange-500/20 uppercase tracking-wide text-lg"
              >
                {formStatus === 'idle' && (
                  <>Envoyer ma demande <ArrowRight className="w-6 h-6 ml-1" /></>
                )}
                {formStatus === 'submitting' && 'Traitement en cours...'}
                {formStatus === 'success' && 'Demande envoyée avec succès !'}
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
