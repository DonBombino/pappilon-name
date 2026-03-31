import React from "react";
import { motion } from "framer-motion";

const partners = [
  {
    name: "Mecachrome",
    logo: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/5975e6947_entreprise-partenaire-mecachrome-lavage-auto-amboise.png",
    alt: "Mecachrome partenaire King Kong Wash lavage auto Amboise",
    url: "https://www.mecachrome.com",
  },
  {
    name: "Daniel Moquet",
    logo: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3f0e54718_entreprise-partenaire-danielmoquet-lavage-auto-amboise.png",
    alt: "Daniel Moquet signe vos allées partenaire nettoyage automobile Amboise",
    url: "https://www.daniel-moquet.com",
  },
  {
    name: "Laurier Automobiles",
    logo: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d787005d4_entreprise-partenaire-laurier-lavage-autoamboise.png",
    alt: "Laurier Automobiles Blois Amboise Pocé-sur-Cisse partenaire lavage auto",
    url: null,
  },
  {
    name: "Maçonnerie Bouclet",
    logo: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8a19c43f6_entreprise-partenaire-maconneriebouclet-lavage-auto-amboise.png",
    alt: "Maçonnerie Bouclet partenaire King Kong Wash nettoyage véhicules Amboise",
    url: null,
  },
  {
    name: "Maîtrise 37",
    logo: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/cfae1812c_entreprise-partenaire-maitrise37-lavage-auto-amboise.png",
    alt: "Maîtrise 37 expert construction Indre-et-Loire partenaire lavage auto Amboise",
    url: null,
  },
  {
    name: "École de Conduite des Lycées",
    logo: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/79c93f9c0_entreprise-partenaire-autoecoledeslycees-lavage-auto-amboise.png",
    alt: "Auto École des Lycées Amboise partenaire King Kong Wash nettoyage voiture",
    url: null,
  },
  {
    name: "Action Enfance - Village d'Enfants Amboise",
    logo: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/32a54a67f_entreprise-partenaire-villagedenfantamboise-lavage-auto-amboise.png",
    alt: "Village d'Enfants Action Enfance Amboise partenaire lavage automobile",
    url: "https://www.actionenfance.org",
  },
];

export default function TrustBanner() {
  return (
    <section className="py-16 bg-white border-t border-[#0B132B]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[#0B132B]/30 text-xs font-semibold tracking-widest uppercase mb-10">
          Ils nous font confiance — Partenaires & Clients Entreprises
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {partners.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" title={p.name}>
                  <img
                    src={p.logo}
                    alt={p.alt}
                    className="h-12 sm:h-14 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-200"
                    />
                    </a>
                    ) : (
                    <img
                    src={p.logo}
                    alt={p.alt}
                    className="h-12 sm:h-14 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-200"
                    />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}