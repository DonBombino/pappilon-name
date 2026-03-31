import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import TrustBanner from "@/components/shared/TrustBanner";
import { Building2, Clock, FileText, Truck, Car, ArrowRight, Users, Calendar, Shield } from "lucide-react";

const IMG_FLEET = "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3921f9dcf_nettoyage-flotte-vehicules-utilitaires-entreprises-amboise.png";

export default function Professionnels() {
  const advantages = [
    { icon: Clock, title: "Gain de temps = Productivité", description: "Vos salariés ne perdent plus de temps en station. Nous intervenons pendant leurs heures de travail, sur votre parking." },
    { icon: Building2, title: "Image de marque", description: "Des véhicules d'entreprise impeccables reflètent le professionnalisme et les valeurs de votre société." },
    { icon: FileText, title: "Facturation simplifiée", description: "Contrat mensuel, facturation unique, suivi des interventions. Gestion administrative minimale." },
    { icon: Shield, title: "Préparation retour leasing", description: "Évitez les frais de remise en état LOA/LLD grâce à notre préparation professionnelle avant restitution." }
  ];

  const services = [
    { icon: Car, title: "Véhicules de fonction", description: "Berlines, SUV, citadines... Entretien régulier ou ponctuel de votre flotte de véhicules de société." },
    { icon: Truck, title: "Utilitaires & VUL", description: "Fourgons, camionnettes, véhicules techniques. Nettoyage intérieur/extérieur adapté à l'usage intensif." },
    { icon: Users, title: "Avantage salarié", description: "Proposez un service de lavage sur lieu de travail comme avantage pour vos collaborateurs." }
  ];

  return (
    <div className="pt-20">

      {/* Hero with real fleet image */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMG_FLEET}
            alt="Nettoyage flotte véhicules utilitaires entreprises Amboise Indre-et-Loire - King Kong Wash"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B132B]/92 via-[#0B132B]/75 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="inline-block text-[#C5A065] text-xs font-semibold tracking-widest uppercase mb-4 border-b border-[#C5A065]/40 pb-1">
              Espace Pro & Flottes — Artisans & B2B
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
              Entretien flotte & image de marque <span className="text-[#C5A065]">pour pros</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-white/70 text-sm leading-relaxed mb-8">
              Valorisation de l'image de marque, véhicules de fonction irréprochables, entretien flotte automobile et nettoyage auto premium pour artisans & entreprises.
              Intervention directement sur votre parc — Indre-et-Loire (37) et Loir-et-Cher (41).
            </motion.p>
            <h2 className="sr-only">Nettoyage auto professionnel, entretien flotte automobile entreprise, préparation retour leasing LOA LLD, remise à neuf véhicule utilitaire artisan — Tours, Amboise, Blois</h2>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-3">
              <Link to={createPageUrl("Contact")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C5A065] text-white font-semibold hover:bg-[#b8935a] transition-colors text-sm">
                Demander un Devis Pro <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="tel:+33619266649"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors text-sm">
                06 19 26 66 49
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <h2 className="sr-only">Entretien flotte automobile entreprise et préparation retour leasing LOA LLD - Tours, Amboise, Blois, Pocé-sur-Cisse</h2>

      {/* Advantages */}
      <section className="py-20 bg-[#0B132B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Vos Avantages</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">Pourquoi les entreprises nous font confiance</h2>
            <div className="w-12 h-0.5 bg-[#C5A065] mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {advantages.map((adv, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: index * 0.08 }}
                className="flex gap-5 p-7 bg-[#1A365D] rounded-2xl border border-white/10">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white/5">
                  <adv.icon className="w-5 h-5 text-[#1B9CBE]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white mb-1.5">{adv.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{adv.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Nos Services B2B</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B132B] mt-3">Solutions adaptées à chaque besoin</h2>
            <div className="w-12 h-0.5 bg-[#C5A065] mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {services.map((service, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: index * 0.08 }}
                className="p-8 rounded-2xl border border-[#0B132B]/15 bg-[#0B132B] text-center">
                <div className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-5 bg-white/10 border border-white/10">
                  <service.icon className="w-6 h-6 text-[#1B9CBE]" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-[#0B132B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Notre méthode</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-2">Un processus simple et efficace</h2>
              <div className="w-10 h-0.5 bg-[#C5A065] mb-10" />
              <div className="space-y-6">
                {[
                  { title: "Audit de vos besoins", desc: "Nous analysons votre parc automobile et définissons la fréquence et le type d'interventions." },
                  { title: "Proposition sur mesure", desc: "Devis personnalisé, planning d'intervention, contrat adapté à votre budget." },
                  { title: "Interventions planifiées", desc: "Nous intervenons aux dates convenues, directement sur votre parking ou site." },
                  { title: "Suivi et facturation", desc: "Rapport mensuel et facturation unique pour simplifier votre gestion." }
                ].map((item, index) => (
                  <motion.div key={index} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="flex gap-4">
                    <div className="w-7 h-7 rounded-full bg-[#C5A065] flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white mb-1">{item.title}</h3>
                      <p className="text-white/55 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <img src={IMG_FLEET}
                alt="Flotte véhicules utilitaires entreprise entretien mobile Amboise Indre-et-Loire"
                className="w-full aspect-video object-cover rounded-2xl border border-slate-200" />
              <div className="absolute -bottom-5 -left-5 bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#C5A065]" />
                  <div>
                    <p className="text-[#127ba3] font-semibold text-sm">Intervention flexible</p>
                    <p className="text-[#333333]/50 text-xs">Du lundi au dimanche · 8h–20h</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <TrustBanner />

      {/* CTA */}
      <section className="py-20 bg-[#0B132B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">Simplifiez la gestion de votre flotte automobile</h2>
          <p className="text-white/70 text-sm leading-relaxed mb-10 max-w-xl mx-auto">
            Contactez-nous pour une étude personnalisée et un devis adapté aux besoins de votre entreprise en Indre-et-Loire et Loir-et-Cher.
          </p>
          <Link to={createPageUrl("Contact")}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#C5A065] text-white font-semibold hover:bg-[#b8935a] transition-colors text-sm">
            Demander un Devis Pro <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}