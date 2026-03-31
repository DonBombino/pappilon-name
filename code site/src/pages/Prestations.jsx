import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Droplets, Leaf, Shield, Wind, Star, RefreshCw, ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";

const prestations = [
  {
    icon: Droplets,
    title: "Lavage Intérieur & Extérieur",
    id: "lavage",
    color: "#1B9CBE",
    tagline: "La prestation complète, de l'habitacle à la carrosserie",
    problem: "La poussière s'incruste dans les fibres, les traces de doigts ternissent les plastiques, et les stations de lavage automatiques laissent des micro-rayures invisibles à l'œil nu mais qui s'accumulent et dégradent la brillance de votre carrosserie sur le long terme.",
    solution: "Chez King Kong Wash, chaque intervention débute par une inspection visuelle. L'intérieur est traité méthodiquement : aspiration haute puissance, nettoyage à la vapeur des aérations, plastiques traités surface par surface. L'extérieur est lavé selon la méthode Safe Wash (deux seaux + mitaine douce) qui élimine toute particule avant contact, garantissant zéro micro-rayure. Jantes nettoyées à la brosse, passages de roues dégraissés, joints de portes traités.",
    benefit: "Votre véhicule retrouve un éclat showroom. L'habitacle est sain, sans traces, sans odeurs résiduelles. Une prestation réalisée à votre domicile ou sur votre lieu de travail, sans que vous ayez à vous déplacer.",
    features: ["Aspiration complète moquettes & sièges", "Tableau de bord, plastiques & aérations", "Vitres intérieures sans traces", "Méthode Safe Wash carrosserie", "Nettoyage jantes & passages de roues", "Joints de portes & seuils traités"],
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/19ae1ce07_nettoyage-interieur-voiture-domicile-amboise.jpg", label: "Intérieur impeccable" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/a2f1435b3_lavage-exterieur-carrosserie-brillante-tours-37.png", label: "Extérieur brillant" },
    ],
  },
  {
    icon: Shield,
    title: "Rénovation des Cuirs",
    id: "cuirs",
    color: "#C5A065",
    tagline: "Cuirs nettoyés, nourris et protégés — résultat visible immédiatement",
    problem: "Le cuir automobile est un matériau vivant qui se dessèche, craquelle et se décolore sous l'effet des UV, de la transpiration et de l'usage quotidien. Les produits grande surface n'hydratent que la surface sans pénétrer la fibre, laissant un dépôt gras qui attire la poussière.",
    solution: "Notre protocole en 3 phases : nettoyage avec un dégraissant cuir pH neutre (élimine taches, crème solaire, transpiration sans agresser les pores), puis nourrissage avec un lait à base d'huiles naturelles qui pénètre la fibre et restaure la souplesse, enfin protection avec un conditionneur formant un film anti-UV et anti-taches invisible.",
    benefit: "Cuir assoupli, protégé durablement, avec une finition mate ou légèrement satinée selon votre préférence. Résultat visible au premier regard, durable plusieurs mois.",
    features: ["Nettoyage dégraissant pH neutre", "Brossage délicat haute précision", "Nourrissage & réhydratation", "Protection longue durée anti-UV", "Sièges avant & arrière, volant", "Console, accoudoirs & habillages portes"],
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/a874be279_enovation-cuir-auto-avant-apres-amboise-1.jpg", label: "Avant traitement" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/5e49d095a_enovation-cuir-auto-avant-apres-amboise-2.jpg", label: "Après traitement" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/9b1ad0d8e_enovation-cuir-auto-avant-apres-amboise-3.jpg", label: "Résultat final" },
    ],
  },
  {
    icon: Leaf,
    title: "Soin des Plastiques",
    id: "plastiques",
    color: "#1B9CBE",
    tagline: "Plastiques blanchis ? On les rend noirs, nets et protégés durablement",
    problem: "Les plastiques non peints (pare-chocs, joncs, passages de roues, rétroviseurs) blanchissent et vieillissent prématurément sous l'action des UV et des intempéries. C'est l'un des signes visuels les plus frappants du vieillissement d'un véhicule. Les sprays « rénovateur plastique » du commerce ne font que déposer un film brillant en surface qui disparaît au premier lavage.",
    solution: "Nous procédons d'abord à un dégraissage complet pour retirer toute cire, silicone ou ancien traitement. Nous appliquons ensuite un rénovateur plastiques longue durée à base de polymères qui pénètre dans les pores du matériau et lie les pigments pour un noircissement durable. Pour les plastiques intérieurs ternes, un nettoyant adapté suivi d'un protecteur mat ou brillant redonne l'aspect d'origine.",
    benefit: "Plastiques extérieurs uniformément noirs et protégés contre les UV pour plusieurs mois. Aspect intérieur soigné et propre, sans le brillant artificiel des produits basse gamme.",
    features: ["Dégraissage avant traitement", "Rénovateur longue durée pénétrant", "Pare-chocs, joncs, rétroviseurs", "Passages de roues", "Plastiques intérieurs ternes", "Protection anti-UV & intempéries"],
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f1097cae4_renovation-plastique-exterieur-terne-amboise-1.png", label: "Avant rénovation" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/931199bb8_renovation-plastique-exterieur-terne-amboise-2.png", label: "En cours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b1b380787_renovation-plastique-exterieur-terne-amboise-3.png", label: "Résultat" },
    ],
  },
  {
    icon: Wind,
    title: "Désinfection Ozone",
    id: "ozone",
    color: "#C5A065",
    tagline: "Élimination des odeurs tenaces à 99,9% — Habitacle assaini en profondeur",
    problem: "Certaines odeurs résistent à tous les nettoyages classiques : tabac imprégné dans les fibres textiles, odeur d'animal de compagnie persistante, moisissures suite à une infiltration d'eau, odeurs alimentaires ou de vomi. Aucun parfum d'habitacle ne résout le problème, il masque simplement.",
    solution: "Le générateur d'ozone diffuse du O₃ dans l'habitacle fermé pendant une durée calibrée. L'ozone est un oxydant puissant qui neutralise à 99,9% les molécules odorantes, les bactéries, les moisissures et les acariens, sans laisser de résidu chimique. Le nébuliseur d'assainissement complète l'action en pulvérisant un principe actif micronisé qui atteint les fibres les plus profondes. Après traitement, l'habitacle retrouve une neutralité olfactive totale.",
    benefit: "Habitacle sain, neutre, sans odeur. Zéro résidu chimique. Idéal en préparation de revente, après transport d'animaux fréquent, ou pour les fumeurs.",
    features: ["Générateur d'ozone O₃ professionnel", "Nébulisation d'assainissement", "Odeurs fumée, animaux, moisissures", "Neutralisation bactéries & acariens", "Zéro résidu chimique", "Traitement calibré selon l'état"],
  },
  {
    icon: Star,
    title: "Pack Spécial Revente",
    id: "revente",
    color: "#C5A065",
    tagline: "Vendez plus vite et plus cher — Préparation professionnelle avant mise en vente",
    problem: "Un acheteur juge votre véhicule en moins de 30 secondes. Un habitacle qui sent le renfermé, des sièges tachés ou des plastiques gris feront immédiatement baisser sa perception de valeur — et son offre de prix. À l'inverse, un véhicule impeccable justifie le prix demandé et raccourcit le délai de vente.",
    solution: "Le pack comprend une remise à neuf complète de l'habitacle (aspiration, nettoyage de tous les plastiques, traitement cuirs ou tissus, désodorisation) suivie d'un traitement extérieur soigné (carrosserie, jantes, plastiques extérieurs renoircis, vitres sans traces). Bilan visuel avant/après pour valoriser votre annonce.",
    benefit: "Votre véhicule présenté dans le meilleur état possible, valorisant son prix de vente et raccourcissant significativement le délai de transaction.",
    features: ["Bilan complet avant / après", "Intérieur remis à neuf", "Cuirs ou tissus traités", "Désodorisation systématique", "Extérieur soigné jantes & carrosserie", "Plastiques extérieurs rénovés"],
  },
  {
    icon: RefreshCw,
    title: "Formules Abonnement",
    id: "abonnement",
    color: "#1B9CBE",
    tagline: "Votre véhicule toujours impeccable — Planifié, sans y penser",
    problem: "Un véhicule non entretenu régulièrement accumule des salissures qui s'incrustent progressivement dans les fibres et les matériaux. Les cuirs secs craquellent, les plastiques grisonnent, les moquettes s'incrustent. Résultat : une dépréciation accélérée de votre bien.",
    solution: "Les formules abonnement King Kong Wash sont pensées pour les particuliers exigeants et les professionnels. Nous planifions les interventions à la fréquence choisie ensemble (mensuelle, bi-mensuelle, trimestrielle) et nous intervenons automatiquement. Aucune gestion de votre côté. Des options ponctuelles peuvent s'ajouter (rénovation cuirs, traitement ozone) au fil des saisons.",
    benefit: "Un véhicule constamment en bon état, une dépréciation ralentie, et un tarif préférentiel abonné. Idéal pour les flottes d'entreprise et les particuliers qui utilisent leur véhicule quotidiennement.",
    features: ["Fréquence au choix (mensuelle, trimestrielle...)", "Interventions planifiées automatiquement", "Tarif préférentiel abonné", "Pas de gestion administrative", "Options ponctuelles à la carte", "Adapté particuliers & flottes pro"],
  },
];

function PhotoGallery({ photos }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#0B132B]/5 mb-2">
        <img
          src={photos[active].src}
          alt={photos[active].label}
          className="w-full h-full object-cover transition-opacity duration-300"
          loading="lazy"
        />
      </div>
      {photos.length > 1 && (
        <div className="flex gap-2">
          {photos.map((ph, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setActive(i); }}
              className={`flex-1 rounded-lg overflow-hidden border-2 transition-colors ${i === active ? "border-[#C5A065]" : "border-transparent opacity-60 hover:opacity-100"}`}
            >
              <img src={ph.src} alt={ph.label} className="w-full h-14 object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <p className="text-xs text-[#0B132B]/40 mt-2 text-center font-medium">{photos[active].label}</p>
    </div>
  );
}

function PrestaCard({ p }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      id={p.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl overflow-hidden border border-[#0B132B]/10 scroll-mt-24"
    >
      {/* Card header — toujours visible */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left group"
      >
        <div className="grid grid-cols-1 md:grid-cols-4">
          {/* Colonne icône / titre */}
          <div className="bg-[#0B132B] p-8 flex flex-col justify-between md:col-span-1">
            <div>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                style={{ background: `${p.color}18`, border: `1.5px solid ${p.color}40` }}>
                <p.icon className="w-7 h-7" style={{ color: p.color }} />
              </div>
              <h2 className="text-xl font-bold text-white mb-1">{p.title}</h2>
              <p className="text-white/45 text-sm leading-snug">{p.tagline}</p>
            </div>
            <div className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${open ? "text-[#C5A065]" : "text-white/50 group-hover:text-[#C5A065]"}`}>
              {open ? "Réduire" : "Voir le détail"}
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </div>
          </div>

          {/* Colonne feature chips */}
          <div className="md:col-span-3 bg-white p-8 flex items-center">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
              {p.features.map((f, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#f8f9fb] border border-[#0B132B]/8">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A065] flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-[#0B132B]/75 font-medium leading-snug">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </button>

      {/* Détail accordéon */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden"
          >
            <div className={`border-t border-[#0B132B]/8 bg-[#f8f9fb] p-8 grid gap-5 ${p.photos ? "grid-cols-1 lg:grid-cols-4" : "grid-cols-1 lg:grid-cols-3"}`}>
              <div className="rounded-2xl border border-[#0B132B]/10 bg-white p-6">
                <p className="text-xs font-bold text-[#0B132B]/35 uppercase tracking-widest mb-3">Le problème</p>
                <p className="text-sm text-[#0B132B]/65 leading-relaxed">{p.problem}</p>
              </div>
              <div className="rounded-2xl border border-[#1B9CBE]/25 bg-[#1B9CBE]/5 p-6">
                <p className="text-xs font-bold text-[#1B9CBE] uppercase tracking-widest mb-3">Notre solution</p>
                <p className="text-sm text-[#0B132B]/65 leading-relaxed">{p.solution}</p>
              </div>
              <div className="rounded-2xl border border-[#C5A065]/30 bg-[#C5A065]/8 p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold text-[#C5A065] uppercase tracking-widest mb-3">Le bénéfice</p>
                  <p className="text-sm text-[#0B132B]/75 leading-relaxed font-semibold">{p.benefit}</p>
                </div>
                <Link
                  to={createPageUrl("Contact")}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#C5A065] text-white hover:bg-[#b8935a] transition-colors"
                >
                  Demander un devis <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              {p.photos && (
                <div className="rounded-2xl border border-[#0B132B]/10 bg-white p-4">
                  <p className="text-xs font-bold text-[#0B132B]/35 uppercase tracking-widest mb-3">Nos réalisations</p>
                  <PhotoGallery photos={p.photos} />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Prestations() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [location]);

  return (
    <div className="pt-20">
      <section className="py-20 bg-[#0B132B] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">
            Notre Savoir-Faire
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-3 leading-tight">
            Soins esthétiques & pressing<br /><span className="text-[#C5A065]">auto premium à domicile</span>
          </motion.h1>
          <h2 className="sr-only">Préparation esthétique véhicules, soin des cuirs, pressing intérieur vapeur, rénovation carrosserie, remise à neuf véhicule — Amboise, Tours, Blois (37 &amp; 41)</h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-white/60 text-sm max-w-xl mx-auto">
            Cliquez sur chaque prestation pour découvrir le détail complet : problème, méthode technique et bénéfice client.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {prestations.map((p) => (
            <PrestaCard key={p.id} p={p} />
          ))}
        </div>
      </section>
    </div>
  );
}