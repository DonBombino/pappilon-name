import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 bg-[#0B132B]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-white/60 text-xs font-semibold tracking-widest uppercase">Devis Gratuit</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-5">
            Prêt à faire briller votre véhicule ?
          </h2>
          <p className="text-white/70 text-sm leading-relaxed mb-10 max-w-xl mx-auto">
            Demandez votre devis gratuit en 2 minutes. Intervention à domicile ou sur votre lieu 
            de travail dans les départements 37 et 41.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to={createPageUrl("Contact")}
              className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#C5A065] text-white font-semibold rounded-full hover:bg-[#b8935a] transition-colors text-sm"
            >
              Demander un Devis Gratuit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <a
              href="tel:+33619266649"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              06 19 26 66 49
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}