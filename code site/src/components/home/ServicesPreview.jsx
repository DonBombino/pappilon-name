import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Car, Building2, Droplets, Shield, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Nettoyage Mobile Premium",
    description: "Un service haut de gamme qui vient chez vous. Aspirateur de chantier, vapeur, produits pros — résultat showroom à domicile.",
    link: "Prestations",
    anchor: "lavage",
  },
  {
    icon: Shield,
    title: "Soin Expert Sans Rayure",
    description: "Méthode Safe Wash certifiée. Zéro contact abrasif, zéro micro-rayure. Votre carrosserie respectée à chaque intervention.",
    link: "Prestations",
    anchor: "lavage",
  },
  {
    icon: Car,
    title: "Protection Longue Durée",
    description: "Cuirs nourris, plastiques rénovés, traitements hydrophobes. Votre véhicule protégé des UV et des intempéries pendant des mois.",
    link: "Prestations",
    anchor: "cuirs",
    featured: true,
  },
  {
    icon: Building2,
    title: "Solutions Flottes Pro",
    description: "Contrats entreprise, entretien de flotte, utilitaires et véhicules de société. Facturation, créneaux dédiés, tarifs négociés.",
    link: "Professionnels",
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Nos Services</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B132B] mt-3">
            L'Excellence du Detailing Mobile
          </h2>
          <div className="w-12 h-0.5 bg-[#C5A065] mx-auto mt-4" />
          <p className="text-[#0B132B]/55 mt-5 max-w-xl mx-auto text-sm leading-relaxed">
            De la citadine au tracteur, des utilitaires aux véhicules 9 places — King Kong Wash intervient partout dans les dép. 37 et 41.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Link
                to={service.anchor ? `${createPageUrl(service.link)}#${service.anchor}` : createPageUrl(service.link)}
                className="group flex flex-col h-full p-7 rounded-2xl border border-[#C5A065]/40 bg-[#C5A065] transition-all duration-200 hover:-translate-y-1 hover:bg-[#b8935a]"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 bg-white/20 border border-white/30">
                  <service.icon className="w-5 h-5 text-white" />
                </div>

                <h3 className="text-base font-bold mb-2 text-white">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed flex-1 text-white/80">
                  {service.description}
                </p>

                <div className="flex items-center gap-1 mt-5 text-sm font-semibold text-white">
                  Découvrir <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}