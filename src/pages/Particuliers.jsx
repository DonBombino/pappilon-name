import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Check, Crown, Gem, ArrowRight, AlertTriangle, Car, Sparkles } from "lucide-react";
import TrustBanner from "@/components/shared/TrustBanner";

const IMG_INTERIOR = "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/447f44097_nettoyage-interieur-voiture-pressing-sieges.jpg";
const IMG_EXTERIOR = "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c51761d43_nettoyage-detailing-auto-professionnel-amboise.png";

const interiorPlans = [
  {
    name: "Express",
    price: "Dès 60€",
    features: ["Dépoussiérage complet", "Aspiration minutieuse", "Nettoyage plastiques", "Nettoyage vitres intérieures"],
  },
  {
    name: "Basic",
    price: "Dès 80€",
    badge: "Le plus demandé",
    features: ["Tout l'Express +", "Shampoing des sièges", "Pressing en profondeur des sièges", "Nettoyage des passages de porte"],
    popular: true,
  },
  {
    name: "Premium",
    price: "Dès 100€",
    features: ["Tout le Basic +", "Pressing moquettes & tapis", "Coffre traité en profondeur"],
  },
];

const exteriorPlans = [
  {
    name: "Express",
    price: "Dès 50€",
    features: ["Mousse active", "Lavage manuel doux — technique 2 seaux", "Nettoyage des vitres et séchage à la main"],
  },
  {
    name: "Premium",
    price: "Dès 70€",
    badge: "Recommandé",
    features: ["Tout l'Express +", "Décontamination chimique carrosserie", "Nettoyage intérieur des jantes", "Dressing des pneumatiques"],
    popular: true,
  },
];

const clubRhythms = [
  { label: "Bimensuel", sub: "2 lavages / mois", desc: "Le summum de l'exigence." },
  { label: "Mensuel", sub: "1 lavage / mois", desc: "Le confort au quotidien." },
  { label: "Trimestriel", sub: "1 lavage / 3 mois", desc: "L'entretien régulier." },
  { label: "Semestriel", sub: "1 lavage / 6 mois", desc: "La remise à niveau." },
];

const vipFeatures = [
  "Nettoyage Intérieur Premium complet",
  "Nettoyage Extérieur Premium complet",
  "Rénovation et soin des plastiques",
  "Nettoyage et soin des cuirs",
  "Démontage des sièges (si la configuration du véhicule le permet) pour un nettoyage en profondeur optimal",
];

function PlanCard({ name, price, features, popular, badge, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className={`relative flex flex-col gap-5 rounded-2xl border p-7 ${
      popular ? "border-[#C5A065] bg-[#1A365D]" : "border-white/10 bg-[#0B132B]"
      }`}
    >
      {badge && (
        <span className="absolute -top-3 left-5 px-3 py-1 rounded-full bg-[#C5A065] text-white text-xs font-bold">
          {badge}
        </span>
      )}
      <div>
        <h3 className={`text-base font-bold ${popular ? "text-[#C5A065]" : "text-white"}`}>{name}</h3>
        <p className="text-white/50 text-sm font-semibold mt-0.5">{price}</p>
      </div>
      <ul className="space-y-2.5 flex-1">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-white/70">
            <Check className="w-3.5 h-3.5 text-[#C5A065] mt-0.5 flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Particuliers() {
  const [activeTab, setActiveTab] = useState("interieur");

  return (
    <div className="pt-20">

      {/* HERO */}
      <section className="py-20 px-4 text-center bg-[#0B132B] border-b border-white/10">
        <div className="max-w-3xl mx-auto">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">
            Espace Particuliers
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5 leading-tight">
            Le confort du Detailing Mobile,<br />directement chez vous.
          </motion.h1>
          <div className="w-12 h-0.5 bg-[#C5A065] mx-auto mb-6" />
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-white/60 text-base leading-relaxed mb-10 max-w-2xl mx-auto">
            Ne perdez plus votre week-end en station de lavage. King Kong Wash se déplace chez vous (37/41) 
            pour sublimer votre véhicule — de la citadine au 4x4, utilitaires, 9 places, motos.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4">
            {["Noté 5/5 sur Google", "Unité 100% Autonome", "Safe Wash 0 Rayure"].map((b, i) => (
              <span key={i} className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white text-[#333333]/60 text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A065]" />{b}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRESTATIONS */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Nos Formules</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B132B] mt-2 mb-3">Soins Intérieurs & Extérieurs</h2>
            <div className="w-10 h-0.5 bg-[#C5A065] mx-auto mb-4" />
          </div>

          {/* Tabs */}
          <div className="flex gap-0 justify-center mb-8 rounded-full border border-[#0B132B]/20 w-fit mx-auto overflow-hidden">
            <button
              onClick={() => setActiveTab("interieur")}
              className={`flex items-center gap-2 px-6 py-2.5 font-semibold text-sm transition-all ${
                activeTab === "interieur" ? "bg-[#0B132B] text-white" : "bg-white text-[#0B132B]/60 hover:text-[#0B132B]"
              }`}
            >
              <Car className="w-4 h-4" /> Intérieur
            </button>
            <button
              onClick={() => setActiveTab("exterieur")}
              className={`flex items-center gap-2 px-6 py-2.5 font-semibold text-sm transition-all ${
                activeTab === "exterieur" ? "bg-[#0B132B] text-white" : "bg-white text-[#0B132B]/60 hover:text-[#0B132B]"
              }`}
            >
              <Sparkles className="w-4 h-4" /> Extérieur
            </button>
          </div>

          {/* Dynamic photo */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mb-8 rounded-2xl overflow-hidden border border-white/10"
              >
              <img
              src={activeTab === "interieur" ? IMG_INTERIOR : IMG_EXTERIOR}
              alt={
                activeTab === "interieur"
                  ? "Nettoyage intérieur voiture pressing sièges - King Kong Wash Amboise"
                  : "Nettoyage detailing auto professionnel carrosserie Amboise Pocé-sur-Cisse"
              }
              className="w-full h-64 sm:h-96 object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {activeTab === "interieur" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
              {interiorPlans.map((p, i) => <PlanCard key={p.name} {...p} delay={i * 0.08} />)}
            </div>
          )}
          {activeTab === "exterieur" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto mb-10">
              {exteriorPlans.map((p, i) => <PlanCard key={p.name} {...p} delay={i * 0.08} />)}
            </div>
          )}

          <div className="text-center">
            <Link to={createPageUrl("Contact")}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#C5A065] text-white font-bold hover:bg-[#b8935a] transition-colors text-sm">
              Demander un devis exact pour mon modèle <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* PACK REMISE À NEUF */}
      <section className="py-20 px-4 bg-[#0B132B]">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="border border-[#C5A065] rounded-2xl p-10 sm:p-14">
            <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Gem className="w-5 h-5 text-[#C5A065]" />
                  <span className="text-[#C5A065] text-xs font-bold tracking-widest uppercase">Offre Ultime</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Pack Remise à Neuf</h2>
                <p className="text-[#C5A065] font-bold text-xl mt-2">Dès 200€</p>
              </div>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C5A065] text-[#C5A065] font-bold text-xs">
                <Crown className="w-3.5 h-3.5" /> VIP
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-xl">
              L'offre incontournable pour maximiser la valeur de revente de votre véhicule ou retrouver le plaisir du neuf.
            </p>
            <ul className="space-y-3 mb-8">
              {vipFeatures.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-white/80 text-sm">
                  <span className="w-4 h-4 mt-0.5 rounded-full border border-[#C5A065] flex items-center justify-center flex-shrink-0">
                    <Check className="w-2.5 h-2.5 text-[#C5A065]" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Link to={createPageUrl("Contact")}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#C5A065] text-white font-bold hover:bg-[#b8935a] transition-colors text-sm">
              <Gem className="w-4 h-4" /> Réserver mon Pack Remise à Neuf
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CLUB MAINTENANCE */}
      <section className="py-20 px-4 bg-[#1A365D]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Abonnement</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-1">Le Club Maintenance</h2>
            <div className="w-10 h-0.5 bg-[#C5A065] mx-auto mb-4" />
            <p className="text-white/50 max-w-lg mx-auto text-sm">
              Roulez dans un véhicule impeccable toute l'année, sans y penser.
            </p>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-xl border border-amber-300 bg-amber-50 mb-10 max-w-lg mx-auto">
            <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-amber-800 text-xs font-medium">
              Accessible uniquement après la réalisation d'une prestation <strong>Intérieur Premium initiale</strong>.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {clubRhythms.map((r, i) => (
              <motion.div key={r.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="p-5 bg-[#0B132B] rounded-2xl border border-white/10 text-center">
                <p className="text-[#C5A065] font-bold text-sm">{r.label}</p>
                <p className="text-white/60 text-xs font-semibold mt-1">{r.sub}</p>
                <p className="text-white/35 text-xs mt-2 italic">{r.desc}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-white/25 text-xs mb-8">Engagement 12 mois. Paiement mensualisé par prélèvement SEPA.</p>
          <div className="text-center">
            <Link to={createPageUrl("Contact")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#127ba3] text-white font-bold hover:bg-[#0f6a8f] transition-colors text-sm">
              <Crown className="w-4 h-4" /> Vérifier mon éligibilité
            </Link>
          </div>
        </div>
      </section>

      <TrustBanner />
    </div>
  );
}