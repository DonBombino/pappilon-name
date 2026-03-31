import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Crown,
  AlertTriangle,
  Check,
  Lock,
  CreditCard,
  Scale,
  Sparkles,
  ArrowRight,
  CalendarDays,
} from "lucide-react";

const plans = [
  {
    id: "semestriel",
    frequency: "Semestriel",
    rhythm: "1 lavage / 6 mois",
    tagline: "La remise à niveau",
    credits: 2,
    monthlyPrice: null,
    totalYear: null,
    priceLabel: "Sur devis",
    perWash: null,
    color: "border-white/10",
    highlight: false,
    icon: "🔁",
    features: [
      "2 crédits lavage / an",
      "Lavage Intérieur Standard inclus",
      "Rappel d'entretien automatique",
      "Tarif abonné garanti",
    ],
  },
  {
    id: "trimestriel",
    frequency: "Trimestriel",
    rhythm: "1 lavage / 3 mois",
    tagline: "L'entretien régulier",
    credits: 4,
    monthlyPrice: null,
    totalYear: null,
    priceLabel: "Sur devis",
    perWash: null,
    color: "border-[#1B9CBE]/30",
    highlight: false,
    icon: "📅",
    features: [
      "4 crédits lavage / an",
      "Lavage Intérieur Standard inclus",
      "Priorité de planning",
      "Tarif abonné garanti",
      "Rappel d'entretien automatique",
    ],
  },
  {
    id: "mensuel",
    frequency: "Mensuel",
    rhythm: "1 lavage / mois",
    tagline: "Le confort au quotidien",
    credits: 12,
    monthlyPrice: null,
    totalYear: null,
    priceLabel: "Sur devis",
    perWash: null,
    color: "border-[#C5A065]/50",
    highlight: true,
    icon: "⭐",
    features: [
      "12 crédits lavage / an",
      "Lavage Intérieur Premium inclus",
      "Priorité de planning garantie",
      "Tarif abonné préférentiel",
      "Rappel mensuel automatique",
      "Accès à l'offre Duo (-10%)",
    ],
  },
  {
    id: "bimensuel",
    frequency: "Bimensuel",
    rhythm: "2 lavages / mois",
    tagline: "Le summum de l'exigence",
    credits: 24,
    monthlyPrice: null,
    totalYear: null,
    priceLabel: "Sur devis",
    perWash: null,
    color: "border-[#C5A065]/80",
    highlight: false,
    icon: "👑",
    features: [
      "24 crédits lavage / an",
      "Lavage Intérieur Premium inclus",
      "Accès prioritaire absolu",
      "Tarif VIP négocié",
      "Suivi personnalisé du véhicule",
      "Accès à l'offre Duo (-10%)",
      "Bilan annuel offert",
    ],
  },
];

const conditions = [
  {
    icon: Lock,
    emoji: "🔒",
    title: "Engagement 12 mois",
    text: "Nos formules sont des contrats annuels avec un système de crédits de lavage lissés sur la durée.",
  },
  {
    icon: CreditCard,
    emoji: "💳",
    title: "Paiement simplifié",
    text: "Facturation par prélèvement automatique mensuel (SEPA). Aucune gestion de votre part.",
  },
  {
    icon: Scale,
    emoji: "⚖️",
    title: "Garantie Équité",
    text: "En cas de défaut de paiement ou de résiliation anticipée après consommation d'un lavage, une régularisation de la différence au tarif unitaire sera facturée.",
  },
  {
    icon: Sparkles,
    emoji: "🧹",
    title: "État du véhicule",
    text: "Le Club Maintenance est un service d'entretien régulier. Si le véhicule présente un état de saleté anormal ou extrême lors du passage, un supplément tarifaire pourra être appliqué.",
  },
];

export default function ClubMaintenance() {
  return (
    <section className="py-24 bg-[#0B132B] relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(197,160,101,0.08)_0%,_transparent_60%)]"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A065]/40 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A065]/20 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-[#C5A065]/40"></div>
            <Crown className="w-8 h-8 text-[#C5A065]" />
            <div className="h-px w-12 bg-[#C5A065]/40"></div>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            <span className="text-[#C5A065]">👑 LE CLUB MAINTENANCE</span>
          </h2>
          <p className="text-xl font-semibold tracking-widest text-white/80 uppercase mb-6">
            King Kong Wash
          </p>
          <p className="text-white/60 max-w-2xl mx-auto text-base">
            Votre véhicule impeccable toute l'année, sans effort. 
            Choisissez votre rythme, nous nous occupons du reste.
          </p>
        </motion.div>

        {/* ⚠️ Prerequisite Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mb-14 p-5 rounded-2xl border border-amber-500/40 bg-amber-500/5 flex flex-col sm:flex-row items-start sm:items-center gap-4 max-w-4xl mx-auto"
        >
          <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <p className="text-amber-400 font-semibold mb-1">⚠️ Condition d'accès obligatoire</p>
            <p className="text-white/70 text-sm leading-relaxed">
              L'adhésion au Club Maintenance nécessite la réalisation préalable d'un{" "}
              <span className="text-white font-semibold">"Lavage Intérieur Premium"</span>{" "}
              pour remettre le véhicule à neuf. Cette étape garantit que le Club commence 
              dans les meilleures conditions pour votre véhicule.
            </p>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-3xl flex flex-col border-2 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${plan.color} ${
                plan.highlight
                  ? "bg-gradient-to-b from-[#C5A065]/15 to-[#1A365D] shadow-lg shadow-[#C5A065]/10"
                  : "bg-[#1A365D]"
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-0 right-0 h-1 gold-gradient"></div>
              )}
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="px-4 py-1.5 rounded-full gold-gradient text-[#111111] text-xs font-bold whitespace-nowrap shadow-lg">
                    LE PLUS CHOISI
                  </span>
                </div>
              )}

              <div className={`p-6 ${plan.highlight ? "pt-8" : ""}`}>
                {/* Icon & Frequency */}
                <div className="text-3xl mb-3">{plan.icon}</div>
                <h3 className="text-xl font-bold text-white mb-1">{plan.frequency}</h3>
                <p className="text-[#C5A065] text-sm font-semibold mb-1">{plan.rhythm}</p>
                <p className="text-white/50 text-xs mb-5 italic">"{plan.tagline}"</p>

                {/* Credits visual */}
                <div className="flex items-center gap-2 mb-5 p-3 rounded-xl bg-white/5">
                  <CalendarDays className="w-4 h-4 text-[#C5A065]" />
                  <span className="text-white text-sm font-medium">
                    <span className="text-[#C5A065] font-bold text-lg">{plan.credits}</span> crédits / an
                  </span>
                </div>

                {/* Price */}
                <div className="mb-5 text-center py-3 border-t border-white/5 border-b">
                  <p className="text-white/40 text-xs mb-1">Tarif</p>
                  <p className="text-[#C5A065] font-bold text-lg">{plan.priceLabel}</p>
                  <p className="text-white/40 text-xs mt-1">Devis personnalisé selon véhicule</p>
                </div>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                      <Check className="w-4 h-4 text-[#C5A065] mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA inside card */}
              <div className="mt-auto px-6 pb-6">
                <Link
                  to={createPageUrl("Contact")}
                  className={`block w-full text-center py-3 rounded-full text-sm font-semibold transition-all ${
                    plan.highlight
                      ? "gold-gradient text-[#0B132B] hover:shadow-lg hover:shadow-[#C5A065]/20"
                      : "border border-[#C5A065]/40 text-[#C5A065] hover:bg-[#C5A065]/10"
                  }`}
                >
                  Choisir cette formule
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Link
            to={createPageUrl("Contact")}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full gold-gradient text-[#0B132B] font-bold text-lg hover:shadow-2xl hover:shadow-[#C5A065]/30 transition-all hover:-translate-y-1"
          >
            <Crown className="w-5 h-5" />
            Vérifier mon éligibilité & S'abonner
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-white/40 text-xs mt-4">
            Prérequis : Lavage Intérieur Premium réalisé au préalable
          </p>
        </motion.div>

        {/* Conditions Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-[#1A365D] p-8 max-w-4xl mx-auto"
        >
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-1 h-6 rounded-full gold-gradient block"></span>
            Modalités & Engagements — Conditions claires et transparentes
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {conditions.map((c, i) => (
              <div key={i} className="flex gap-3">
                <span className="text-xl flex-shrink-0 leading-none mt-0.5">{c.emoji}</span>
                <div>
                  <p className="text-white text-sm font-semibold mb-1">{c.title}</p>
                  <p className="text-white/50 text-xs leading-relaxed">{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-white/5">
            <p className="text-white/30 text-xs leading-relaxed text-center">
              Ces conditions s'appliquent à toutes les formules Club Maintenance King Kong Wash. 
              Pour toute question, contactez-nous au <a href="tel:+33619266649" className="text-[#C5A065] hover:underline">06 19 26 66 49</a> ou{" "}
              <a href="mailto:kingkong.wash.pro@gmail.com" className="text-[#C5A065] hover:underline">kingkong.wash.pro@gmail.com</a>.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}