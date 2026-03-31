import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { MapPin, ChevronDown, Phone, ArrowRight, Droplets, Zap, CheckCircle2 } from "lucide-react";

const zones37 = [
  "Amboise", "Pocé-sur-Cisse", "Montlouis-sur-Loire", "Vouvray", "Bléré", "Azay-sur-Cher",
  "Tours", "Saint-Avertin", "Joué-lès-Tours", "Chambray-lès-Tours", "La Riche", "Saint-Cyr-sur-Loire",
  "Fondettes", "Luynes",
];

const zones41 = [
  "Blois", "Vendôme", "Onzain", "Chaumont-sur-Loire", "Montrichard", "Contres",
  "Mer", "Bracieux", "Cour-Cheverny", "Saint-Aignan", "Romorantin-Lanthenay",
];

const faqs = [
  {
    question: "Êtes-vous bien mobile ? Vous venez vraiment à domicile ?",
    answer: "",
  },
  {
    question: "Ai-je besoin d'un robinet d'eau et d'une prise électrique ?",
    answer: "",
  },
  {
    question: "Combien de temps dure une intervention ?",
    answer: "",
  },
  {
    question: "Comment se passe la prise de rendez-vous ?",
    answer: "",
  },
  {
    question: "Intervenez-vous le week-end ?",
    answer: "",
  },
  {
    question: "Quels modes de paiement acceptez-vous ?",
    answer: "",
  },
  {
    question: "Puis-je obtenir une facture pour mon entreprise ?",
    answer: "",
  },
  {
    question: "Intervenez-vous en dehors des zones listées ?",
    answer: "",
  },
];

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.05 }}
      className="border border-[#0B132B]/10 rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-[#0B132B]/3 transition-colors"
      >
        <span className="text-sm font-semibold text-[#0B132B] pr-4">{faq.question}</span>
        <ChevronDown className={`w-4 h-4 text-[#0B132B]/40 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="faq-content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 bg-white border-t border-[#0B132B]/8">
              {faq.answer ? (
                <p className="text-sm text-[#0B132B]/65 leading-relaxed pt-4">{faq.answer}</p>
              ) : (
                <div className="pt-4 flex items-center gap-2 text-[#0B132B]/30 text-xs italic">
                  <span className="w-4 h-4 rounded border-2 border-dashed border-[#0B132B]/20 flex-shrink-0" />
                  Réponse à compléter prochainement
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ZonesFAQ() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-[#0B132B] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">
            Zone d'intervention & FAQ
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-3 leading-tight">
            On vient chez vous —<br /><span className="text-[#C5A065]">Dép. 37 & 41</span>
          </motion.h1>
          <div className="w-12 h-0.5 bg-[#C5A065] mx-auto mb-5" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-white/60 text-sm max-w-xl mx-auto">
            King Kong Wash est un service 100% mobile. Nous intervenons dans l'Indre-et-Loire (37) et le Loir-et-Cher (41), directement à votre adresse.
          </motion.p>
        </div>
      </section>

      {/* Zones */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Couverture géographique</span>
            <h2 className="text-3xl font-bold text-[#0B132B] mt-3">Villes desservies</h2>
            <div className="w-10 h-0.5 bg-[#C5A065] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 37 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="rounded-2xl border border-[#C5A065]/30 bg-[#0B132B] p-8">
              <div className="flex items-center gap-2 mb-5">
                <MapPin className="w-5 h-5 text-[#C5A065]" />
                <h3 className="text-base font-bold text-white">Indre-et-Loire — Dép. 37</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {zones37.map((city) => (
                  <span key={city} className="px-3 py-1 rounded-full bg-white/10 text-white/70 text-xs border border-white/10">
                    {city}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* 41 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}
              className="rounded-2xl border border-[#1B9CBE]/30 bg-[#0B132B] p-8">
              <div className="flex items-center gap-2 mb-5">
                <MapPin className="w-5 h-5 text-[#1B9CBE]" />
                <h3 className="text-base font-bold text-white">Loir-et-Cher — Dép. 41</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {zones41.map((city) => (
                  <span key={city} className="px-3 py-1 rounded-full bg-white/10 text-white/70 text-xs border border-white/10">
                    {city}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Prérequis */}
          <div className="mt-8 rounded-2xl border border-[#0B132B]/10 bg-[#0B132B]/3 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <Droplets className="w-5 h-5 text-[#1B9CBE] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#0B132B]">Point d'eau</p>
                <p className="text-xs text-[#0B132B]/55 mt-0.5">Un robinet extérieur est apprécié pour les prestations avec rinçage. Pas nécessaire pour les prestations intérieur à sec.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-[#C5A065] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#0B132B]">Prise électrique 220V</p>
                <p className="text-xs text-[#0B132B]/55 mt-0.5">Nécessaire selon la prestation (aspiration, polisseuse...). Un câble de 15m est prévu.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#0B132B]/3 border-t border-[#0B132B]/8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Questions fréquentes</span>
            <h2 className="text-3xl font-bold text-[#0B132B] mt-3">FAQ</h2>
            <div className="w-10 h-0.5 bg-[#C5A065] mx-auto mt-4" />
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>

          <p className="text-center text-xs text-[#0B132B]/35 mt-8">
            Une question non listée ? Appelez-nous directement au{" "}
            <a href="tel:+33619266649" className="text-[#C5A065] font-medium hover:underline">06 19 26 66 49</a>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0B132B] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Vous êtes dans notre zone ?</h2>
          <p className="text-white/60 text-sm mb-8">Demandez votre devis gratuit en 2 minutes.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={createPageUrl("Contact")}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#C5A065] text-white font-semibold hover:bg-[#b8935a] transition-colors text-sm">
              Demander un Devis <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+33619266649"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors text-sm">
              <Phone className="w-4 h-4" /> 06 19 26 66 49
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}