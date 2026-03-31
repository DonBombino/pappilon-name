import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Leaf, Briefcase, Handshake, Gem, ArrowRight, MapPin, ChevronDown, Droplets, Zap, Phone } from "lucide-react";

const IMG_MATERIEL = "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d003737b1_entreprise-lavage-auto-domicile-materiel-amboise.jpg";
const IMG_DETAILING = "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c51761d43_nettoyage-detailing-auto-professionnel-amboise.png";

const values = [
  { icon: Leaf, title: "Écologie", iconColor: "text-[#1B9CBE]", description: "Technique Safe Wash à faible consommation d'eau, produits biodégradables pour respecter votre véhicule et la planète." },
  { icon: Briefcase, title: "Professionnalisme", iconColor: "text-[#1B9CBE]", description: "Matériel professionnel, formations continues, ponctualité et rigueur à chaque intervention." },
  { icon: Handshake, title: "Authenticité", iconColor: "text-[#C5A065]", description: "Un artisan passionné, pas une franchise. Remy intervient personnellement sur chaque véhicule avec honnêteté totale." },
  { icon: Gem, title: "Exigence", iconColor: "text-[#C5A065]", description: "Technique Safe Wash garantie 0 rayure. Produits premium. Zéro compromis sur la qualité." }
];

const timeline = [
  { year: "Juillet 2025", title: "La création", desc: "Remy, passionné d'automobile et expert en detailing, fonde King Kong Wash à Pocé-sur-Cisse, au cœur du secteur d'Amboise." },
  { year: "Automne 2025", title: "Les premiers clients", desc: "Le bouche-à-oreille fait son effet. Les premiers particuliers d'Amboise, Pocé-sur-Cisse et Montlouis-sur-Loire découvrent la différence." },
  { year: "Hiver 2025", title: "L'expansion", desc: "King Kong Wash étend son intervention à Tours, Blois et tout le secteur 37/41. Les entreprises locales font appel au service pour leur flotte." },
  { year: "2026", title: "Aujourd'hui", desc: "King Kong Wash est la référence du lavage auto mobile en Indre-et-Loire. Chaque jour, de nouveaux véhicules retrouvent leur éclat." }
];

const zones37 = ["Amboise", "Pocé-sur-Cisse", "Montlouis-sur-Loire", "Vouvray", "Bléré", "Tours", "Saint-Avertin", "Joué-lès-Tours", "Chambray-lès-Tours", "La Riche", "Fondettes", "Luynes", "Azay-sur-Cher"];
const zones41 = ["Blois", "Vendôme", "Onzain", "Chaumont-sur-Loire", "Montrichard", "Contres", "Mer", "Bracieux", "Cour-Cheverny", "Saint-Aignan", "Romorantin-Lanthenay"];

const faqs = [
  { question: "Êtes-vous bien mobile ? Vous venez vraiment à domicile ?", answer: "" },
  { question: "Ai-je besoin d'un robinet d'eau et d'une prise électrique ?", answer: "" },
  { question: "Combien de temps dure une intervention ?", answer: "" },
  { question: "Comment se passe la prise de rendez-vous ?", answer: "" },
  { question: "Intervenez-vous le week-end ?", answer: "" },
  { question: "Quels modes de paiement acceptez-vous ?", answer: "" },
  { question: "Puis-je obtenir une facture pour mon entreprise ?", answer: "" },
  { question: "Intervenez-vous en dehors des zones listées ?", answer: "" },
];

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.04 }}
      className="border border-[#0B132B]/10 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-[#0B132B]/3 transition-colors">
        <span className="text-sm font-semibold text-[#0B132B] pr-4">{faq.question}</span>
        <ChevronDown className={`w-4 h-4 text-[#0B132B]/40 flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div key="faq" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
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

export default function APropos() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [location]);

  return (
    <div className="pt-20">

      {/* ===== À PROPOS ===== */}
      <section id="apropos" className="py-20 bg-[#0B132B] border-b border-white/10 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="inline-block text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase mb-4">
            Notre Histoire & La Philosophie
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            Né d'une passion,<br /><span className="text-[#C5A065]">l'art du detailing premium.</span>
          </motion.h1>
          <h2 className="sr-only">Artisan expert en rénovation esthétique automobile, nettoyage auto premium et préparation esthétique véhicules à domicile — Pocé-sur-Cisse, Amboise, Tours (37)</h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-white/60 text-sm max-w-xl mx-auto">
            King Kong Wash — artisan expert en detailing et rénovation esthétique automobile, basé à Pocé-sur-Cisse,
            intervenant sur Amboise et toute l'Indre-et-Loire (37) et le Loir-et-Cher (41).
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src={IMG_MATERIEL} alt="Remy fondateur King Kong Wash avec son matériel de nettoyage automobile Amboise Pocé-sur-Cisse"
                  className="w-full aspect-square object-cover rounded-2xl border border-slate-200" />
                <img src={IMG_DETAILING} alt="Nettoyage detailing auto professionnel domicile Amboise Indre-et-Loire King Kong Wash"
                  className="w-full aspect-square object-cover rounded-2xl border border-slate-200 mt-8" />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#C5A065] rounded-full px-5 py-2 text-white text-xs font-bold whitespace-nowrap shadow-md">
                Depuis Juillet 2025 · Pocé-sur-Cisse
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="mt-8 lg:mt-0">
              <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Qui sommes-nous ?</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B132B] mt-3 mb-2">De l'étudiant passionné à l'artisan à plein temps</h2>
              <div className="w-10 h-0.5 bg-[#C5A065] mb-7" />
              <div className="space-y-4 text-[#0B132B]/65 text-sm leading-relaxed">
                <p>King Kong Wash est fondé par <strong className="text-[#0B132B]">Remy</strong>, un passionné d'automobile et expert autodidacte en <strong className="text-[#0B132B]">detailing et rénovation esthétique</strong>. Basé à <strong className="text-[#0B132B]">Pocé-sur-Cisse</strong>, au cœur du secteur d'Amboise, Remy intervient sur toute <strong className="text-[#0B132B]">l'Indre-et-Loire (37)</strong> et le <strong className="text-[#0B132B]">Loir-et-Cher (41)</strong>.</p>
                <p>Sa promesse : venir chez vous avec le matériel d'un professionnel — haute pression, aspirateur de chantier, produits premium — pour un résultat que la station de lavage du coin ne pourra jamais égaler.</p>
                <p>En quelques mois, King Kong Wash s'est imposé comme la référence locale du <strong className="text-[#0B132B]">lavage auto mobile et du detailing à domicile</strong> entre Amboise, Tours et Blois.</p>
                <blockquote className="border-l-2 border-[#C5A065] pl-4 py-1 text-[#0B132B]/50 italic text-xs">
                  "Je ne fais pas ça pour cocher des cases. Je le fais parce que je suis sincèrement passionné par ce métier et par le résultat que je rends à chaque client."
                  <br /><span className="text-[#C5A065] not-italic font-semibold">— Remy, fondateur de King Kong Wash</span>
                </blockquote>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <span className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#C5A065]/30 text-[#C5A065] text-xs font-medium">
                  <MapPin className="w-3.5 h-3.5" /> Basé à Pocé-sur-Cisse / Amboise (37)
                </span>
                <span className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1B9CBE]/30 text-[#1B9CBE] text-xs font-medium">Secteur 37 & 41</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#0B132B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Parcours</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">L'aventure King Kong Wash</h2>
            <div className="w-12 h-0.5 bg-[#C5A065] mx-auto mt-4" />
          </div>
          <div className="relative border-l border-[#C5A065]/30 ml-4 space-y-8">
            {timeline.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="relative pl-8">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#C5A065] border-2 border-white" />
                <p className="text-[#C5A065] text-xs font-bold tracking-widest uppercase mb-1">{item.year}</p>
                <h3 className="text-base font-bold text-white mb-1.5">{item.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Nos Piliers</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B132B] mt-3">Les 4 valeurs qui guident chaque intervention</h2>
            <div className="w-12 h-0.5 bg-[#C5A065] mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="p-8 rounded-2xl border border-[#0B132B]/15 bg-[#0B132B] text-center">
                <div className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-5 bg-white/10 border border-white/10">
                  <v.icon className={`w-6 h-6 ${v.iconColor}`} />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{v.title}</h3>
                <p className="text-white/60 text-xs leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ZONE D'INTERVENTION & FAQ ===== */}
      <section id="faq" className="py-16 bg-[#0B132B]/3 border-t border-[#0B132B]/8 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Zone d'intervention</span>
            <h2 className="text-3xl font-bold text-[#0B132B] mt-3">On vient chez vous — Dép. 37 & 41</h2>
            <div className="w-10 h-0.5 bg-[#C5A065] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="rounded-2xl border border-[#C5A065]/30 bg-[#0B132B] p-7">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-[#C5A065]" />
                <h3 className="text-sm font-bold text-white">Indre-et-Loire — Dép. 37</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {zones37.map((c) => <span key={c} className="px-2.5 py-1 rounded-full bg-white/10 text-white/70 text-xs border border-white/10">{c}</span>)}
              </div>
            </div>
            <div className="rounded-2xl border border-[#1B9CBE]/30 bg-[#0B132B] p-7">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-[#1B9CBE]" />
                <h3 className="text-sm font-bold text-white">Loir-et-Cher — Dép. 41</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {zones41.map((c) => <span key={c} className="px-2.5 py-1 rounded-full bg-white/10 text-white/70 text-xs border border-white/10">{c}</span>)}
              </div>
            </div>
          </div>

          {/* Prérequis */}
          <div className="rounded-2xl border border-[#0B132B]/10 bg-white p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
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
                <p className="text-xs text-[#0B132B]/55 mt-0.5">Nécessaire selon la prestation. Un câble de 15m est prévu de notre côté.</p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="text-center mb-8">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Questions fréquentes</span>
            <h2 className="text-2xl font-bold text-[#0B132B] mt-3">FAQ</h2>
            <div className="w-10 h-0.5 bg-[#C5A065] mx-auto mt-3" />
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => <FAQItem key={i} faq={faq} index={i} />)}
          </div>
          <p className="text-center text-xs text-[#0B132B]/35 mt-8">
            Une question non listée ? Appelez-nous au{" "}
            <a href="tel:+33619266649" className="text-[#C5A065] font-medium hover:underline">06 19 26 66 49</a>
          </p>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16 bg-[#0B132B] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Prêt à confier votre véhicule à Remy ?</h2>
          <p className="text-white/60 text-sm mb-8">Demandez votre devis en 2 minutes. Intervention à domicile ou sur votre lieu de travail.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={createPageUrl("Contact")}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#C5A065] text-white font-semibold hover:bg-[#b8935a] transition-colors text-sm">
              Demander un Devis Gratuit <ArrowRight className="w-4 h-4" />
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