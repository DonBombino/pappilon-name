import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "Marie Claude Pannet",
    location: "Amboise",
    rating: 5,
    text: <>Rémy est un jeune entrepreneur qui allie <strong>savoir-faire, sérieux et sympathie</strong>. Je le recommande sans retenue. Merci à lui pour sa prestation.</>,
  },
  {
    name: "JD",
    location: "Tours",
    rating: 5,
    text: <>Un <strong>très bon professionnel</strong>, je recommande vivement ! Mes sièges étaient sales avec des moisissures et tout est <strong>super propre</strong>. Plusieurs heures nécessaires, <strong>travail minutieux</strong> avec un très grand sens de l'écoute ! Merci beaucoup.</>,
  },
  {
    name: "Tara Thielin",
    location: "Indre-et-Loire",
    rating: 5,
    text: <>Rémy est un jeune homme réactif, sympathique, un bon échange au téléphone. Je lui ai laissé ma voiture 4h, elle est ressortie <strong>comme neuve</strong>. Un <strong>rapport qualité/prix vraiment au top</strong>. Je garde bien sûr le contact pour un entretien régulier. Encore un grand merci 🙏</>,
  },
  {
    name: "Auto-école Conduite des Lycées",
    location: "Tours",
    rating: 5,
    text: <>Le top !!! Quel <strong>gain de temps</strong> et quel plaisir de retrouver son véhicule <strong>comme neuf</strong>, je recommande fortement. Merci King Kong Wash pour ton <strong>sérieux et ta gentillesse</strong>. Au plaisir de te revoir pour les prochains véhicules.</>,
  },
  {
    name: "Girorou Shop",
    location: "Amboise",
    rating: 5,
    text: <>J'ai laissé mon camion lors de mon passage à Amboise et j'ai rencontré un <strong>jeune homme très investi dans son travail</strong>. Le résultat est nickel : mon camion est <strong>ressorti comme neuf</strong>. Je ne peux que recommander. Encore merci et à très bientôt !</>,
  },
  {
    name: "Elena Vaudano",
    location: "Tours",
    rating: 5,
    text: <>WOW ! Je suis choquée du résultat 😍 <strong>4h de travail acharné</strong> pour transformer ma voiture dégoûtante en <strong>voiture neuve</strong> ! <strong>Professionnel, gentil, efficace</strong>… allez-y les yeux fermés ✨</>,
  },
];

const Stars = () => (
  <div className="flex gap-0.5 mb-4">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-4 h-4 fill-[#C5A065] text-[#C5A065]" />
    ))}
  </div>
);

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  const visible = [
    testimonials[active % testimonials.length],
    testimonials[(active + 1) % testimonials.length],
    testimonials[(active + 2) % testimonials.length],
  ];

  return (
    <section className="py-24 bg-[#0B132B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase mb-4"
          >
            Avis Clients Vérifiés
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-white leading-tight"
          >
            Ils nous ont confié leur véhicule :<br />
            <span className="text-[#C5A065]">Avis sur nos nettoyages auto</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-16 h-0.5 bg-[#C5A065] mx-auto mt-5"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-white/50 text-sm mt-4 max-w-xl mx-auto"
          >
            Des particuliers et professionnels qui nous font confiance en Indre-et-Loire & Loir-et-Cher
          </motion.p>
        </div>

        {/* Desktop grid (3 visible) */}
        <div className="hidden md:grid grid-cols-3 gap-6 mb-10">
          {visible.map((t, i) => (
            <motion.div
              key={active + i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.07 }}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-7 flex flex-col"
            >
              <Quote className="w-7 h-7 text-[#C5A065]/30 mb-3" />
              <Stars />
              <p className="text-white/75 leading-relaxed text-sm mb-6 flex-1 italic">
                "{t.text}"
              </p>
              <div className="border-t border-white/10 pt-4">
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-[#1B9CBE] text-xs mt-0.5">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile single card */}
        <div className="md:hidden mb-8">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-7"
          >
            <Quote className="w-7 h-7 text-[#C5A065]/30 mb-3" />
            <Stars />
            <p className="text-white/75 leading-relaxed text-sm mb-6 italic">
              "{testimonials[active].text}"
            </p>
            <div className="border-t border-white/10 pt-4">
              <p className="text-white font-semibold text-sm">{testimonials[active].name}</p>
              <p className="text-[#1B9CBE] text-xs mt-0.5">{testimonials[active].location}</p>
            </div>
          </motion.div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-white/15 hover:border-[#C5A065] hover:bg-[#C5A065]/10 flex items-center justify-center transition-all text-white/60 hover:text-[#C5A065]"
            aria-label="Précédent"
          >
            ‹
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-6 bg-[#C5A065]" : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-white/15 hover:border-[#C5A065] hover:bg-[#C5A065]/10 flex items-center justify-center transition-all text-white/60 hover:text-[#C5A065]"
            aria-label="Suivant"
          >
            ›
          </button>
        </div>

        {/* Trust indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-white/25 text-xs">
            ⭐⭐⭐⭐⭐ — Note moyenne 5/5
          </p>
        </motion.div>
      </div>
    </section>
  );
}