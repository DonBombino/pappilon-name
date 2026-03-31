import React from "react";
import { motion } from "framer-motion";
import { Check, Crown, Sparkles, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const exteriorPlans = [
  {
    id: "ext-express",
    badge: null,
    icon: "⚡",
    name: "Extérieur Express",
    tagline: "Propre & rapide",
    price: "39",
    description: "L'essentiel pour une carrosserie impeccable",
    features: [
      "Pré-rinçage haute pression",
      "Application mousse active",
      "Lavage manuel doux — technique 2 seaux",
      "Rinçage et séchage soigné",
      "Nettoyage des vitres extérieures",
      "Durée : environ 1h",
    ],
    popular: false,
    vip: false,
  },
  {
    id: "ext-premium",
    badge: "Le Plus Complet",
    icon: "✨",
    name: "Extérieur Premium",
    tagline: "Protection longue durée",
    price: "69",
    description: "Express + décontamination et jantes",
    features: [
      "Tout l'Extérieur Express +",
      "Décontamination chimique de la carrosserie",
      "Nettoyage jantes intérieures",
      "Traitement plastiques extérieurs",
      "Protection lustrant carrosserie",
      "Durée : environ 2h",
    ],
    popular: true,
    vip: false,
  },
];

const vipPack = {
  name: "Pack Remise à Neuf",
  tagline: "L'offre ultime — revente ou plaisir pur",
  price: "149",
  description: "L'offre ultime pour la revente ou le plaisir. Le véhicule ressort comme sorti du showroom.",
  features: [
    "Intérieur Premium complet",
    "Extérieur Premium complet",
    "Rénovation plastiques ternis",
    "Traitement & nettoyage cuir",
    "Démontage des zones inaccessibles",
    "Traitement anti-odeur",
    "Polissage carrosserie",
    "Idéal préparation revente",
    "Durée : environ 5-6h",
  ],
};

export default function ExteriorPackages() {
  return (
    <section className="py-20 bg-[#0B132B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-[#1B9CBE] text-sm font-semibold tracking-widest uppercase">Solutions Extérieures</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">
            Sublimez la <span className="text-[#C5A065]">carrosserie</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            Technique Safe Wash garantie 0 rayure — méthode 2 seaux professionnelle.
          </p>
        </div>

        {/* Exterior Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-12">
          {exteriorPlans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                plan.popular
                  ? "bg-gradient-to-b from-[#C5A065]/15 to-[#1A365D] border-2 border-[#C5A065]/50"
                  : "bg-[#1A365D] border border-white/10"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full gold-gradient text-[#0B132B] text-sm font-semibold whitespace-nowrap">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="text-3xl mb-3">{plan.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-1">{plan.name}</h3>
              <p className="text-[#C5A065] text-sm font-semibold mb-1 italic">"{plan.tagline}"</p>
              <p className="text-white/50 text-sm mb-5">{plan.description}</p>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-[#C5A065]">{plan.price}€</span>
                <span className="text-white/40 text-sm">/ véhicule</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-white/70">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-[#C5A065]/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#C5A065]" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                to={createPageUrl("Contact")}
                className={`block text-center py-4 rounded-full font-semibold transition-all ${
                  plan.popular
                    ? "gold-gradient text-[#0B132B] hover:shadow-lg hover:shadow-[#C5A065]/20"
                    : "border-2 border-[#C5A065] text-[#C5A065] hover:bg-[#C5A065] hover:text-[#0B132B]"
                }`}
              >
                Réserver ce Forfait
              </Link>
            </motion.div>
          ))}
        </div>

        {/* VIP Pack Remise à Neuf */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden border-2 border-[#C5A065] bg-[#0B132B] shadow-2xl shadow-[#C5A065]/15"
        >
          {/* Top golden stripe */}
          <div className="absolute top-0 left-0 right-0 h-1 gold-gradient"></div>

          {/* VIP badge */}
          <div className="absolute top-6 right-6">
            <span className="flex items-center gap-1.5 px-4 py-2 rounded-full gold-gradient text-[#0B132B] font-bold text-sm shadow-lg">
              <Crown className="w-4 h-4" />
              Pack VIP
            </span>
          </div>

          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-[#0B132B]" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white">{vipPack.name}</h3>
                    <p className="text-[#C5A065] text-sm font-semibold italic">"{vipPack.tagline}"</p>
                  </div>
                </div>

                <p className="text-white/70 leading-relaxed mb-6">
                  {vipPack.description}
                </p>

                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-bold text-[#C5A065]">{vipPack.price}€</span>
                  <span className="text-white/40">/ véhicule</span>
                </div>

                <Link
                  to={createPageUrl("Contact")}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full gold-gradient text-[#0B132B] font-bold text-lg hover:shadow-xl hover:shadow-[#C5A065]/30 transition-all hover:-translate-y-1"
                >
                  <Crown className="w-5 h-5" />
                  Réserver ce Pack
                </Link>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {vipPack.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 rounded-xl bg-[#C5A065]/5 border border-[#C5A065]/15">
                    <div className="mt-0.5 w-5 h-5 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#111111]" />
                    </div>
                    <span className="text-white/80 text-sm">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}