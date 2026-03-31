import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Car, Truck, Tractor, ArrowRight, Sparkles, CheckCircle2, RefreshCw, Star } from "lucide-react";

const vehicleCategories = [
{
  id: "citadines",
  label: "Citadines & Compactes",
  examples: "Clio, 208, Polo, Yaris, C3, Fiesta...",
  interior: [
  { gamme: "Essentiel", desc: "Aspiration + tableau de bord + vitres", price: "À partir de 60 €" },
  { gamme: "Confort", desc: "Essentiel + shampouinage moquettes", price: "À partir de 90 €" },
  { gamme: "Premium", desc: "Confort + cuirs/plastiques + désodorisation", price: "À partir de 120 €" }],

  exterior: [
  { gamme: "Lavage", desc: "Carrosserie Safe Wash + jantes", price: "À partir de 50 €" },
  { gamme: "Soin", desc: "Lavage + plastiques + protection cire", price: "À partir de 70 €" }]

},
{
  id: "berlines",
  label: "Berlines & Petits SUV",
  examples: "308, Golf, Mégane, Kadjar, Captur, MG...",
  popular: true,
  interior: [
  { gamme: "Essentiel", desc: "Aspiration + tableau de bord + vitres", price: "À partir de 80 €" },
  { gamme: "Confort", desc: "Essentiel + shampouinage + passages portes", price: "À partir de 110 €" },
  { gamme: "Premium", desc: "Confort + cuirs + désinfection ozone", price: "À partir de 140 €" }],

  exterior: [
  { gamme: "Lavage", desc: "Carrosserie Safe Wash + jantes", price: "À partir de 60 €" },
  { gamme: "Soin", desc: "Lavage + plastiques + protection cire", price: "À partir of 80 €" }]

},
{
  id: "grands-suv",
  label: "Grands SUV & Familiales",
  examples: "5008, Koleos, Jogger, Scenic, Tiguan Allspace...",
  interior: [
  { gamme: "Essentiel", desc: "Aspiration 3 rangées + tableau de bord", price: "À partir de 100 €" },
  { gamme: "Confort", desc: "Essentiel + shampouinage + coffre", price: "À partir de 140 €" },
  { gamme: "Premium", desc: "Confort + cuirs + vapeur + ozone", price: "À partir de 180 €" }],

  exterior: [
  { gamme: "Lavage", desc: "Carrosserie Safe Wash + jantes", price: "À partir de 70 €" },
  { gamme: "Soin", desc: "Lavage + plastiques + protection cire", price: "À partir de 90 €" }]

},
{
  id: "7-places",
  label: "Monospaces & Véhicules 7 Places",
  examples: "Renault Espace, VW Touran, Seat Alhambra, Ford Galaxy...",
  interior: [
  { gamme: "Essentiel", desc: "Aspiration intégrale 7 places + tableau de bord", price: "À partir de 140 €" },
  { gamme: "Confort", desc: "Essentiel + shampouinage sièges + grand coffre", price: "À partir de 200 €" },
  { gamme: "Premium", desc: "Confort + traitement complet + vapeur + ozone", price: "À partir de 240 €" }],

  exterior: [
  { gamme: "Lavage", desc: "Carrosserie Safe Wash + jantes", price: "À partir de 80 €" },
  { gamme: "Soin", desc: "Lavage + dressing plastiques + protection cire", price: "À partir de 100 €" }]

},
{
  id: "9-places",
  label: "Minibus & Véhicules 9 Places",
  examples: "Renault Trafic Combi, Citroën SpaceTourer, Mercedes Vito...",
  interior: [
  { gamme: "Essentiel", desc: "Aspiration XXL 9 places + poste de conduite", price: "À partir de 180 €" },
  { gamme: "Confort", desc: "Essentiel + shampouinage des 9 sièges + sols", price: "À partir de 240 €" },
  { gamme: "Premium", desc: "Confort + désinfection totale + traitement odeurs", price: "Sur devis" }],

  exterior: [
  { gamme: "Lavage", desc: "Carrosserie Safe Wash + jantes et passages de roues", price: "À partir de 100 €" },
  { gamme: "Soin", desc: "Lavage + dressing grands plastiques + protection cire", price: "À partir de 120 €" }]

},
{
  id: "utilitaires",
  label: "Utilitaires & Fourgons",
  examples: "Kangoo, Transit, Ducato, Vito, Berlingo...",
  interior: [
  { gamme: "Essentiel", desc: "Cabine + aspiration zone de chargement", price: "À partir de 100 €" },
  { gamme: "Confort", desc: "Essentiel + désinfection + plastiques", price: "À partir de 130 €" },
  { gamme: "Premium", desc: "Confort + vapeur + traitement complet", price: "À partir de 160 €" }],

  exterior: [
  { gamme: "Lavage", desc: "Carrosserie + jantes + seuils", price: "À partir de 100 €" },
  { gamme: "Soin", desc: "Lavage + plastiques + protection carrosserie", price: "À partir de 130 €" }]

}];


const options = [
{ name: "Traitement d'Ozone", detail: "Élimination odeurs fumée, animaux, moisissures à 99,9%", price: "+ 30 €" },
{ name: "Rénovation plastiques intérieurs", detail: "Plastiques ternes remis à neuf, protection mat ou brillant", price: "+ 15 €" },
{ name: "Rénovation plastiques extérieurs", detail: "Pare-chocs, joncs, passages de roues renoircis durablement", price: "+ 15 €" },
{ name: "Pressing / Shampouinage sièges", detail: "Détachage en profondeur, sièges tissu ou alcantara", price: "+ 20 €" },
{ name: "Traitement hydrophobe carrosserie", detail: "Cire ou céramique de base — l'eau glisse, la carrosserie brille", price: "+ 25 €" },
{ name: "Traitement hydrophobe vitres", detail: "Effet lotus sur le pare-brise et les vitres latérales", price: "+ 20 €" },
{ name: "Élimination poils d'animaux", detail: "Brossage anti-statique + aspiration spécialisée", price: "+ 15 €" }];


export default function Tarifs() {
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
      {/* Hero */}
      <section className="py-20 bg-[#0B132B] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">
            Véhicules & Tarifs
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-3 leading-tight">
            Tarifs clairs,<br /><span className="text-[#C5A065]">sans surprise</span>
          </motion.h1>
          <div className="w-12 h-0.5 bg-[#C5A065] mx-auto mb-5" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-white/60 text-sm max-w-xl mx-auto">
            3 gammes Intérieur · 2 gammes Extérieur — pour chaque catégorie de véhicule. Devis gratuit et sans engagement.
          </motion.p>
        </div>
      </section>

      {/* Vehicle sections */}
      <section className="py-16 bg-[#f4f6fa]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {vehicleCategories.map((cat, idx) =>
          <div key={cat.id} id={cat.id} className="scroll-mt-24 rounded-2xl overflow-hidden border border-[#0B132B]/12">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.05 }}>
                {/* Catégorie header */}
                <div className="bg-[#0B132B] px-8 py-5 flex items-center gap-4">
                  <Car className="w-5 h-5 text-[#C5A065] flex-shrink-0" />
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-white">{cat.label}</h2>
                    <p className="text-sm text-white/45 mt-0.5">{cat.examples}</p>
                  </div>
                  {cat.popular &&
                <span className="text-xs font-bold bg-[#C5A065] text-white px-3 py-1.5 rounded-full flex-shrink-0">⭐ Le plus demandé</span>
                }
                </div>

                <div className="bg-white p-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Intérieur */}
                  <div>
                    <p className="text-xs font-bold text-[#1B9CBE] uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#1B9CBE]/10 border border-[#1B9CBE]/30 flex items-center justify-center text-[#1B9CBE] text-[10px]">I</span>
                      Intérieur — 3 gammes
                    </p>
                    <div className="space-y-3">
                      {cat.interior.map((g, i) =>
                    <div key={i} className={`flex items-center justify-between p-4 rounded-xl border ${i === 2 ? "border-[#C5A065] bg-[#0B132B]" : i === 1 ? "border-[#0B132B]/20 bg-[#0B132B]/4" : "border-[#0B132B]/10 bg-white"}`}>
                          <div>
                            <p className={`text-base font-bold ${i === 2 ? "text-[#C5A065]" : "text-[#0B132B]"}`}>{g.gamme}</p>
                            <p className={`text-sm mt-0.5 ${i === 2 ? "text-white/55" : "text-[#0B132B]/55"}`}>{g.desc}</p>
                          </div>
                          <span className={`text-base font-extrabold flex-shrink-0 ml-4 ${i === 2 ? "text-white" : "text-[#C5A065]"}`}>{g.price}</span>
                        </div>
                    )}
                    </div>
                  </div>
                  {/* Extérieur */}
                  <div>
                    <p className="text-xs font-bold text-[#C5A065] uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#C5A065]/10 border border-[#C5A065]/30 flex items-center justify-center text-[#C5A065] text-[10px]">E</span>
                      Extérieur — 2 gammes
                    </p>
                    <div className="space-y-3">
                      {cat.exterior.map((g, i) =>
                    <div key={i} className={`flex items-center justify-between p-4 rounded-xl border ${i === 1 ? "border-[#C5A065]/40 bg-[#C5A065]/5" : "border-[#0B132B]/10 bg-white"}`}>
                          <div>
                            <p className="text-base font-bold text-[#0B132B]">{g.gamme}</p>
                            <p className="text-sm text-[#0B132B]/55 mt-0.5">{g.desc}</p>
                          </div>
                          <span className="text-base font-extrabold text-[#C5A065] flex-shrink-0 ml-4">{g.price}</span>
                        </div>
                    )}
                      <div className="flex items-center justify-between p-4 rounded-xl border border-dashed border-[#0B132B]/15 bg-[#0B132B]/2">
                        <div>
                          <p className="text-sm font-bold text-[#0B132B]/40">Complet</p>
                          <p className="text-xs text-[#0B132B]/30 mt-0.5">Lavage + polish + traitement céramique</p>
                        </div>
                        <span className="text-sm text-[#0B132B]/35 font-semibold flex-shrink-0 ml-4">Sur devis</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#f4f6fa] border-t border-[#0B132B]/8 px-8 py-4 flex justify-end">
                  <Link to={createPageUrl("Contact")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#C5A065] text-white hover:bg-[#b8935a] transition-colors">
                    Devis gratuit <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </div>
          )}

          {/* Engins spéciaux */}
          <div id="speciaux" className="scroll-mt-24">
            <div className="rounded-2xl border border-dashed border-[#0B132B]/20 bg-[#0B132B]/3 p-8 flex flex-col md:flex-row items-center gap-6">
              <div className="w-12 h-12 rounded-xl bg-[#0B132B]/8 flex items-center justify-center flex-shrink-0">
                <Tractor className="w-6 h-6 text-[#C5A065]" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-lg font-bold text-[#0B132B] mb-1">Engins Spéciaux & Deux-roues</h2>
                <p className="text-xs text-[#0B132B]/50 mb-2">Motos, quads, engins de chantier, camping-cars...</p>
                <p className="text-sm text-[#0B132B]/60">Chaque intervention est unique. Contactez-nous pour une estimation personnalisée.</p>
              </div>
              <div className="flex-shrink-0 text-center">
                <div className="text-xl font-bold text-[#C5A065] mb-3">Sur devis sur-mesure</div>
                <Link to={createPageUrl("Contact")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#0B132B] text-white hover:bg-[#1A365D] transition-colors">
                  Nous contacter <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pack Spécial Revente */}
      <section id="pack-revente" className="py-16 bg-[#0B132B] scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-[#C5A065] text-xs font-semibold tracking-widest uppercase">Prestation phare</span>
              <h2 className="text-3xl font-bold text-white mt-2 mb-4">Pack Spécial Revente</h2>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Vendez votre véhicule plus vite et plus cher. Remise à neuf complète intérieur + extérieur, désodorisation, bilan avant/après. Un acheteur juge votre voiture en 30 secondes — faites que ce soit une bonne impression.
              </p>
              <ul className="space-y-2 mb-8">
                {["Intérieur remis à neuf complet", "Cuirs ou tissus traités", "Désodorisation systématique", "Extérieur soigné, plastiques rénovés", "Bilan visuel avant / après"].map((f, i) =>
                <li key={i} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A065] flex-shrink-0" />
                    <span className="text-white/70 text-sm">{f}</span>
                  </li>
                )}
              </ul>
              <Link to={createPageUrl("Contact")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C5A065] text-white font-semibold hover:bg-[#b8935a] transition-colors text-sm">
                Demander un devis <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-[#1A365D] border border-white/10 rounded-2xl overflow-hidden">
              <img src="https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b98e27ae7_premium-exterieur-mercedes-cla200-amboise-2.png"

              alt="BMW Série 3 propre et brillante préparée pour la revente - King Kong Wash detailing professionnel" className="w-full h-52 object-cover" />

              
              <div className="p-6 text-center">
                <p className="text-2xl font-bold text-white mb-1">Sur devis</p>
                <p className="text-white/50 text-sm">Selon le gabarit et l'état du véhicule</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formules Abonnement */}
      <section id="abonnement" className="py-16 bg-white border-t border-[#0B132B]/8 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Entretien régulier</span>
            <h2 className="text-3xl font-bold text-[#0B132B] mt-3">Formules Abonnement</h2>
            <div className="w-10 h-0.5 bg-[#C5A065] mx-auto mt-4 mb-4" />
            <p className="text-sm text-[#0B132B]/55 max-w-xl mx-auto">
              Planifiez vos interventions à l'avance, bénéficiez d'un tarif préférentiel et d'un véhicule toujours impeccable — sans y penser.
            </p>
          </div>
          {/* 4 abonnements particuliers — grille avec "Mensuel" mis en avant */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-end">
            {[
            {
              freq: "Trimestriel",
              desc: "1 intervention / trimestre",
              reduction: "-10%",
              badge: null,
              star: false,
              features: [
              "Lavage intérieur ou extérieur",
              "Créneaux prioritaires",
              "Planification automatique",
              "Pas de gestion administrative"]

            },
            {
              freq: "Semestriel",
              desc: "1 intervention / semestre",
              reduction: "-5%",
              badge: null,
              star: false,
              features: [
              "Prestation complète au choix",
              "Tarif préférentiel garanti",
              "Planification à l'avance",
              "Idéal pour les petits rouleurs"]

            },
            {
              freq: "Mensuel",
              desc: "1 intervention / mois",
              reduction: "-15%",
              badge: "⭐ Le plus populaire",
              star: true,
              features: [
              "Alternance intérieur / extérieur",
              "Créneaux prioritaires dédiés",
              "Options à la carte incluses",
              "Véhicule toujours impeccable"]

            },
            {
              freq: "Bimensuel",
              desc: "2 interventions / mois",
              reduction: "-20%",
              badge: null,
              star: false,
              features: [
              "Lavage intérieur + extérieur",
              "Priorité absolue sur les créneaux",
              "Pas de gestion administrative",
              "Résultat showroom en continu"]

            }].
            map((f, i) =>
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.07 }}
            className={`relative rounded-2xl border flex flex-col ${
            f.star ?
            "border-[#C5A065] bg-[#0B132B] p-8 shadow-2xl shadow-[#C5A065]/20 scale-105" :
            "border-[#0B132B]/15 bg-white p-6"}`
            }>
                {f.badge &&
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-xs font-bold bg-[#C5A065] text-white px-4 py-1.5 rounded-full whitespace-nowrap shadow-md">
                    {f.badge}
                  </span>
              }
                <div className={`inline-flex items-center self-start px-3 py-1.5 rounded-full text-sm font-extrabold mb-5 ${f.star ? "bg-[#C5A065] text-white" : "bg-[#0B132B]/8 text-[#0B132B]"}`}>
                  {f.reduction}
                </div>
                <RefreshCw className={`w-6 h-6 mb-3 ${f.star ? "text-[#C5A065]" : "text-[#1B9CBE]"}`} />
                <h3 className={`text-xl font-bold mb-1 ${f.star ? "text-white" : "text-[#0B132B]"}`}>{f.freq}</h3>
                <p className={`text-sm mb-5 ${f.star ? "text-white/55" : "text-[#0B132B]/45"}`}>{f.desc}</p>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {f.features.map((feat, j) =>
                <li key={j} className="flex items-start gap-2">
                      <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${f.star ? "text-[#C5A065]" : "text-[#1B9CBE]"}`} />
                      <span className={`text-sm leading-snug ${f.star ? "text-white/80" : "text-[#0B132B]/70"}`}>{feat}</span>
                    </li>
                )}
                </ul>
                <Link to={createPageUrl("Contact")}
              className={`inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              f.star ?
              "bg-[#C5A065] text-white hover:bg-[#b8935a]" :
              "border border-[#0B132B]/20 text-[#0B132B] hover:bg-[#0B132B] hover:text-white"}`
              }>
                  Sur devis <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Traitements & Options */}
      <section id="options" className="py-16 bg-[#0B132B]/3 border-t border-[#0B132B]/8 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Suppléments à la carte</span>
            <h2 className="text-3xl font-bold text-[#0B132B] mt-3">Traitements & Options</h2>
            <div className="w-10 h-0.5 bg-[#C5A065] mx-auto mt-4 mb-4" />
            <p className="text-sm text-[#0B132B]/55 max-w-xl mx-auto">
              Ces options s'ajoutent à votre prestation principale et peuvent être cumulées.
            </p>
          </div>
          <div className="space-y-3">
            {options.map((opt, i) =>
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between p-5 rounded-xl border border-[#0B132B]/10 bg-white hover:border-[#C5A065]/40 hover:bg-[#C5A065]/3 transition-colors gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <Sparkles className="w-4 h-4 text-[#C5A065] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B132B]">{opt.name}</p>
                    <p className="text-xs text-[#0B132B]/50 mt-0.5">{opt.detail}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-[#0B132B] flex-shrink-0">{opt.price}</span>
              </motion.div>
            )}
          </div>
          <div className="mt-10 text-center">
            <Link to={createPageUrl("Contact")}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#C5A065] text-white font-semibold hover:bg-[#b8935a] transition-colors text-sm">
              Obtenir un devis personnalisé <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#0B132B]/4 border-t border-[#0B132B]/8">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-xs text-[#0B132B]/50 leading-relaxed">
            * Tarifs de départ pour une prestation standard. Le devis final dépend de l'état du véhicule, des options et de la zone d'intervention. Déplacement inclus en 37 & 41. Devis gratuit, sans engagement.
          </p>
        </div>
      </section>
    </div>);

}