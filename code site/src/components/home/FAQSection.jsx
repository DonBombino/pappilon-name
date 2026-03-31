import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Intervenez-vous directement à domicile ?",
    answer: "Oui, je me déplace chez vous. J'ai seulement besoin d'un point d'eau et d'une prise électrique située à moins de 20 mètres du véhicule.",
  },
  {
    question: "Dans quel secteur vous déplacez-vous ?",
    answer: "Je me déplace directement à votre domicile ou sur votre lieu de travail dans toute l'Indre-et-Loire (37) et le Loir-et-Cher (41).",
  },
  {
    question: "Combien de temps dure un nettoyage complet ?",
    answer: "Il faut compter en moyenne 3 heures d'intervention pour garantir un résultat minutieux et professionnel.",
  },
  {
    question: "J'ai beaucoup de poils de chien, cela va-t-il partir ?",
    answer: "Absolument. Grâce à nos brosses spécifiques, nos outils et nos produits professionnels, nous éliminons les poils d'animaux les plus incrustés.",
  },
  {
    question: "Les sièges sont-ils mouillés après le shampouinage ?",
    answer: "Ils restent légèrement humides (mais pas mouillés). Nous conseillons d'aérer le véhicule ou de mettre le chauffage. Une protection est installée sur le siège conducteur en fin de prestation pour que vous puissiez conduire sans être gêné.",
  },
  {
    question: "Que faire de mes affaires personnelles dans le véhicule ?",
    answer: "Je m'occupe de tout. Vos affaires sont soigneusement rangées dans une caisse dédiée, à l'abri de l'eau, de l'humidité et du soleil pendant la prestation.",
  },
  {
    question: "Que se passe-t-il s'il pleut le jour du rendez-vous ?",
    answer: "La météo ne pose aucun problème. Je dispose d'un matériel adapté pour réaliser la prestation dans d'excellentes conditions, quel que soit le temps.",
  },
  {
    question: "Y a-t-il un supplément si mon véhicule est extrêmement sale ?",
    answer: "Oui, un supplément peut s'appliquer si l'état du véhicule nécessite un temps de travail beaucoup plus long que prévu.",
  },
  {
    question: "Comment s'effectue le paiement ?",
    answer: "Le règlement s'effectue à la fin de la prestation, via un lien de paiement en ligne totalement sécurisé.",
  },
];

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="border border-[#0B132B]/10 rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-white hover:bg-[#0B132B]/[0.02] transition-colors"
      >
        <span className="text-sm font-semibold text-[#0B132B]">{faq.question}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#C5A065] flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-sm text-[#0B132B]/65 leading-relaxed border-t border-[#0B132B]/10 pt-4 bg-white">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section className="py-24 bg-[#F8F9FB]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B132B] mt-3">
            Vos questions, nos réponses
          </h2>
          <div className="w-12 h-0.5 bg-[#C5A065] mx-auto mt-4" />
          <p className="text-[#0B132B]/50 mt-5 text-sm leading-relaxed">
            Tout ce que vous devez savoir avant de réserver votre prestation de nettoyage automobile à domicile.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}