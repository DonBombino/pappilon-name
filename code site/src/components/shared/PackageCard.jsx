import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function PackageCard({ 
  name, 
  price, 
  description, 
  features, 
  popular = false,
  delay = 0 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className={`relative rounded-3xl p-8 ${
        popular 
          ? "bg-gradient-to-b from-[#C5A065]/20 to-[#1a1a1a] border-2 border-[#C5A065]/50" 
          : "bg-[#1a1a1a] border border-white/10"
      }`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="px-4 py-1.5 rounded-full gold-gradient text-[#111111] text-sm font-semibold">
            Le Plus Populaire
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
        <p className="text-white/60 text-sm mb-6">{description}</p>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-4xl font-bold text-[#C5A065]">{price}€</span>
          <span className="text-white/40">/ véhicule</span>
        </div>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className="mt-0.5 w-5 h-5 rounded-full bg-[#C5A065]/20 flex items-center justify-center flex-shrink-0">
              <Check className="w-3 h-3 text-[#C5A065]" />
            </div>
            <span className="text-white/80 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to={createPageUrl("Contact")}
        className={`block w-full text-center py-4 rounded-full font-semibold transition-all ${
          popular
            ? "gold-gradient text-[#111111] hover:shadow-lg hover:shadow-[#C5A065]/20"
            : "border-2 border-[#C5A065] text-[#C5A065] hover:bg-[#C5A065] hover:text-[#111111]"
        }`}
      >
        Réserver ce Forfait
      </Link>
    </motion.div>
  );
}