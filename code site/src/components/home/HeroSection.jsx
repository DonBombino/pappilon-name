import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Shield, MapPin, ArrowRight } from "lucide-react";

const HERO_IMAGE = "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/bb0d96fee_lavage-exterieur-auto-carrosserie-brillance.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Lavage extérieur carrosserie brillance - King Kong Wash detailing auto Amboise Pocé-sur-Cisse"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B132B]/95 via-[#0B132B]/75 to-[#0B132B]/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[#C5A065] text-xs font-semibold tracking-widest uppercase mb-5 border-b border-[#C5A065]/40 pb-1"
          >
            Service Premium 100% Mobile · Pocé-sur-Cisse · Dép. 37 & 41
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4"
          >
            Nettoyage & Detailing Auto<br />
            <span className="text-[#C5A065]">à Domicile — Amboise</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/75 text-base sm:text-lg leading-relaxed mb-4 max-w-lg"
          >
            Shampouinage textile, nettoyage vapeur, désinfection par ozone, rénovation cuir & plastiques — on vient chez vous dans tout le 37 et le 41.
          </motion.p>

          {/* SEO véhicules */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.28 }}
            className="text-white/50 text-sm leading-relaxed mb-7 max-w-lg italic"
          >
            Nous nettoyons toutes les catégories de véhicules : de la citadine (Mini) au tracteur, 
            en passant par les utilitaires, les véhicules 9 places, et même les motos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.32 }}
            className="flex flex-wrap gap-4 mb-10 text-white/60 text-sm"
          >
            <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-[#C5A065]" /> Safe Wash 0 Rayure</span>
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#C5A065]" /> Pocé-sur-Cisse / Amboise / 37-41</span>
            <span className="flex items-center gap-2">⭐ Noté 5/5 sur Google</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Link
              to={createPageUrl("Contact")}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C5A065] text-white font-semibold hover:bg-[#b8935a] transition-colors text-sm"
            >
              Demander un Devis Gratuit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              to={`${createPageUrl("Tarifs")}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors text-sm"
            >
              Voir les Forfaits
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}
          className="w-5 h-8 border border-white/25 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-[#C5A065] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}