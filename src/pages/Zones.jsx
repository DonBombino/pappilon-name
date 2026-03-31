import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { MapPin, Star, Phone, ArrowRight, CheckCircle2, Droplets, Zap } from "lucide-react";

export default function Zones() {
  const [activeZone, setActiveZone] = useState(null);

  const zones = [
    {
      id: "amboise",
      city: "Amboise",
      dept: "37",
      region: "Indre-et-Loire",
      keywords: "Lavage auto à domicile Amboise · Detailing mobile Amboise · Nettoyage voiture 37400",
      description:
        "King Kong Wash intervient à Amboise et dans tout le Val de Loire pour le nettoyage de votre voiture à domicile. Résidant sur les bords de Loire, en centre-ville ou dans les quartiers pavillonnaires, profitez d'un service de detailing automobile premium directement sur votre place de stationnement.",
      highlights: [
        "Lavage voiture sans déplacement à Amboise",
        "Pressing sièges et moquettes Amboise",
        "Detailing extérieur polish & cire Amboise",
        "Remise à neuf avant revente Amboise"
      ],
      testimonial: {
        name: "Julien R.",
        text: "Super service à Amboise ! Le résultat sur ma BMW est bluffant. Je recommande vivement.",
        rating: 5
      },
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"
    },
    {
      id: "tours",
      city: "Tours",
      dept: "37",
      region: "Indre-et-Loire",
      keywords: "Nettoyage intérieur auto Tours · Detailing mobile Tours · Lavage voiture domicile 37000",
      description:
        "Vous habitez Tours, Saint-Avertin, Joué-lès-Tours ou Chambray-lès-Tours ? King Kong Wash se déplace directement chez vous pour un nettoyage automobile complet. Idéal pour les actifs qui n'ont pas le temps de perdre leur weekend en station de lavage.",
      highlights: [
        "Nettoyage intérieur voiture Tours domicile",
        "Rénovation cuirs et plastiques Tours",
        "Préparation retour leasing LOA LLD Tours",
        "Entretien flotte automobile entreprise Tours"
      ],
      testimonial: {
        name: "Sarah M.",
        text: "Habitant en appartement à Tours, je n'avais nulle part pour laver ma voiture. King Kong Wash m'a sauvé la mise !",
        rating: 5
      },
      image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80"
    },
    {
      id: "blois",
      city: "Blois",
      dept: "41",
      region: "Loir-et-Cher",
      keywords: "Lavage auto mobile Blois · Detailing voiture Blois · Nettoyage automobile 41000",
      description:
        "King Kong Wash assure des interventions régulières à Blois et dans tout le Loir-et-Cher. Que vous soyez en centre-ville de Blois, dans les quartiers résidentiels ou sur une zone d'activité, notre équipement mobile s'adapte à votre lieu de stationnement.",
      highlights: [
        "Lavage voiture mobile Blois sans eau courante",
        "Detailing complet Blois intérieur extérieur",
        "Nettoyage utilitaires et VUL Blois",
        "Lustrage carrosserie brillante Blois"
      ],
      testimonial: {
        name: "Pierre L.",
        text: "Intervention sur mon parking de bureau à Blois. En rentrant de réunion, ma voiture était impeccable !",
        rating: 5
      },
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80"
    },
    {
      id: "montlouis",
      city: "Montlouis-sur-Loire",
      dept: "37",
      region: "Indre-et-Loire",
      keywords: "Lavage auto Montlouis-sur-Loire · Nettoyage voiture 37270",
      description:
        "Entre Tours et Amboise, King Kong Wash intervient à Montlouis-sur-Loire pour l'entretien de votre véhicule. Service rapide sur rendez-vous, sans contrainte de déplacement pour vous.",
      highlights: [
        "Lavage à domicile Montlouis-sur-Loire",
        "Pack Express dès 49€ sur place",
        "Service disponible le samedi"
      ],
      testimonial: {
        name: "Nathalie B.",
        text: "Très professionnel à Montlouis ! Ma voiture n'avait jamais été aussi propre depuis l'achat.",
        rating: 5
      },
      image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80"
    },
    {
      id: "vendome",
      city: "Vendôme",
      dept: "41",
      region: "Loir-et-Cher",
      keywords: "Nettoyage voiture Vendôme · Detailing mobile 41100",
      description:
        "King Kong Wash dessert régulièrement Vendôme et les communes alentours. Profitez d'un service de nettoyage automobile professionnel sans vous déplacer.",
      highlights: [
        "Detailing mobile Vendôme",
        "Préparation vente véhicule Vendôme",
        "Nettoyage flotte entreprise Vendôme"
      ],
      testimonial: {
        name: "Marc T.",
        text: "Excellent travail sur ma voiture à Vendôme. Je suis vraiment satisfait du résultat.",
        rating: 5
      },
      image: "https://images.unsplash.com/photo-1541447271487-09612b3f49f7?w=600&q=80"
    },
    {
      id: "onzain",
      city: "Onzain & Vallée du Cher",
      dept: "41",
      region: "Loir-et-Cher",
      keywords: "Lavage auto Onzain · Nettoyage voiture Chaumont-sur-Loire · Detailing Montrichard",
      description:
        "Le long de la vallée du Cher, de Montrichard à Chaumont-sur-Loire en passant par Onzain, King Kong Wash vous propose ses services de detailing à domicile dans toute cette zone.",
      highlights: [
        "Lavage auto mobile Onzain",
        "Detailing Montrichard sur rendez-vous",
        "Nettoyage Chaumont-sur-Loire"
      ],
      testimonial: {
        name: "Claire D.",
        text: "Service au top ! Ils se sont déplacés jusqu'à Montrichard sans problème. Travail impeccable.",
        rating: 5
      },
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-[#0B132B] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C5A065]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[#1B9CBE] text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Zones d'Intervention
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Lavage auto mobile{" "}
            <span className="text-[#C5A065]">Amboise, Tours & Blois</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/70 max-w-3xl mx-auto mb-10"
          >
            King Kong Wash intervient dans les départements <strong className="text-white">Indre-et-Loire (37)</strong> et{" "}
            <strong className="text-white">Loir-et-Cher (41)</strong>. Nous venons directement chez vous —
            une simple prise d'eau ou d'électricité peut être nécessaire selon la prestation.
          </motion.p>

          {/* Dept badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 mb-6"
          >
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C5A065]/10 border border-[#C5A065]/30">
              <MapPin className="w-4 h-4 text-[#C5A065]" />
              <span className="text-[#C5A065] font-semibold">Indre-et-Loire (37)</span>
            </div>
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1B9CBE]/10 border border-[#1B9CBE]/30">
              <MapPin className="w-4 h-4 text-[#1B9CBE]" />
              <span className="text-[#1B9CBE] font-semibold">Loir-et-Cher (41)</span>
            </div>
          </motion.div>

          {/* Autonomy note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="inline-flex flex-col sm:flex-row items-center gap-4 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-sm text-white/60"
          >
            <span className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-[#1B9CBE]" />
              Accès à un robinet extérieur apprécié
            </span>
            <span className="hidden sm:block text-white/20">|</span>
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#C5A065]" />
              Prise électrique 220V nécessaire selon prestation
            </span>
          </motion.div>
        </div>
      </section>

      <h2 className="sr-only">Villes d'intervention pour lavage auto mobile - Amboise Tours Blois Loir-et-Cher Indre-et-Loire</h2>

      {/* Cities Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {zones.map((zone, index) => (
              <motion.div
                key={zone.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className={`group rounded-3xl overflow-hidden border transition-all duration-500 cursor-pointer ${
                  activeZone === zone.id
                    ? "border-[#C5A065]/60 shadow-xl shadow-[#C5A065]/10"
                    : "border-[#0B132B]/10 hover:border-[#C5A065]/40"
                }`}
                onClick={() => setActiveZone(activeZone === zone.id ? null : zone.id)}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={zone.image}
                    alt={`Detailing auto mobile ${zone.city}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C5A065]" />
                    <span className="text-white font-semibold">{zone.city}</span>
                    <span className="text-white/50 text-sm">({zone.dept})</span>
                  </div>
                </div>

                {/* Content */}
                <div className="bg-white p-6 border-t border-[#0B132B]/8">
                  {/* SEO keywords micro-text */}
                  <p className="text-[#C5A065]/70 text-xs mb-3 tracking-wide">{zone.keywords}</p>

                  <p className="text-[#0B132B]/65 text-sm leading-relaxed mb-4">
                    {zone.description}
                  </p>

                  {/* Expanded content */}
                  {activeZone === zone.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mb-4"
                    >
                      <ul className="space-y-2 mb-5">
                        {zone.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-[#0B132B]/75">
                            <CheckCircle2 className="w-4 h-4 text-[#C5A065] mt-0.5 flex-shrink-0" />
                            {h}
                          </li>
                        ))}
                      </ul>

                      {/* Geo testimonial */}
                      <div className="p-4 rounded-xl bg-[#0B132B]/5 border border-[#0B132B]/10">
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(zone.testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 text-[#C5A065] fill-[#C5A065]" />
                          ))}
                        </div>
                        <p className="text-[#0B132B]/65 text-sm italic">"{zone.testimonial.text}"</p>
                        <p className="text-[#C5A065] text-xs font-medium mt-2">
                          — {zone.testimonial.name}, {zone.city}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#0B132B]/40">{zone.region}</span>
                    <button className="text-[#C5A065] text-sm font-medium hover:underline flex items-center gap-1">
                      {activeZone === zone.id ? "Réduire" : "Voir détails"}
                      <ArrowRight className={`w-4 h-4 transition-transform ${activeZone === zone.id ? "rotate-90" : ""}`} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Info */}
      <section className="py-16 bg-[#0B132B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#1A365D] border border-white/10 p-8 md:p-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 text-center">
              Ce qu'il faut prévoir pour notre intervention
            </h2>
            <p className="text-white/60 text-center mb-10">
              Pour vous offrir la meilleure prestation possible, nous avons besoin d'un accès minimal sur site.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-5 p-5 rounded-2xl bg-[#C5A065]/5 border border-[#C5A065]/20">
                <div className="w-12 h-12 rounded-xl bg-[#C5A065]/10 flex items-center justify-center flex-shrink-0">
                  <Droplets className="w-6 h-6 text-[#C5A065]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Point d'eau</h3>
                  <p className="text-white/60 text-sm">
                    Un robinet extérieur ou un accès à un point d'eau est nécessaire pour les prestations impliquant un rinçage. 
                    Pour les prestations à sec (intérieur uniquement), aucune eau n'est requise.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 p-5 rounded-2xl bg-[#1B9CBE]/5 border border-[#1B9CBE]/20">
                <div className="w-12 h-12 rounded-xl bg-[#1B9CBE]/10 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-[#1B9CBE]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Prise électrique</h3>
                  <p className="text-white/60 text-sm">
                    Une prise 220V (standard) est nécessaire selon la prestation choisie (aspiration, polisseuse…). 
                    Un câble de rallonge est prévu, mais une prise à moins de 15 mètres est idéale.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-center text-white/40 text-sm mt-8">
              Vous n'êtes pas sûr ? Contactez-nous avant de réserver, nous trouverons une solution ensemble.
            </p>
          </div>
        </div>
      </section>

      {/* Cities list for SEO */}
      <section className="py-12 bg-white border-t border-[#0B132B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#0B132B] mb-6 text-center">
            Toutes nos villes d'intervention
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Amboise", "Tours", "Blois", "Montlouis-sur-Loire", "Vouvray", "Saint-Avertin",
              "Joué-lès-Tours", "Chambray-lès-Tours", "La Riche", "Saint-Cyr-sur-Loire",
              "Fondettes", "Luynes", "Azay-sur-Cher", "Bléré",
              "Vendôme", "Onzain", "Chaumont-sur-Loire", "Montrichard", "Contres",
              "Mer", "Bracieux", "Cour-Cheverny", "Saint-Aignan"
            ].map((city) => (
              <span
                key={city}
                className="px-3 py-1.5 rounded-full bg-[#0B132B]/5 text-[#0B132B]/60 text-sm border border-[#0B132B]/10 hover:border-[#C5A065]/50 hover:text-[#C5A065] transition-colors"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#127ba3] to-[#1B9CBE]"></div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Vous êtes dans notre zone ?
          </h2>
          <p className="text-white/80 mb-8">
            Appelez-nous ou remplissez le formulaire pour recevoir votre devis gratuit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={createPageUrl("Contact")}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full gold-gradient text-[#0B132B] font-semibold text-lg"
            >
              Demander un Devis
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+33619266649"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-lg hover:bg-white/20 transition-all"
            >
              <Phone className="w-5 h-5" />
              06 19 26 66 49
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}