import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Sparkles, Shield, Images } from "lucide-react";

const gallery = [
  {
    id: 34,
    category: ["interior", "exterior", "before-after"],
    title: "Pack Special Revente Premium - Mercedes-Benz CLA 200 AMG Line",
    description: "Preparation a la vente complete vehicule prestige · Renovation esthetique interieur & exterieur · Soin et nettoyage profond des cuirs AMG surpiqures rouges · Shampouinage alcantara sieges avant/arriere · Degraissage console centrale & plastiques interieurs · Lavage carrosserie noire Safe Wash effet miroir · Decontamination jantes AMG 18 pouces · Renovation plastiques exterieurs · Coffre aspire & assaini · Coup de coeur acheteur garanti · Amboise (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/1061db6f1_premium-exterieur-mercedes-cla200-amboise-1.png", alt: "Preparation revente Mercedes CLA 200 AMG avant detailing - carrosserie noire terne sale jantes AMG encrasees poussiere frein - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b98e27ae7_premium-exterieur-mercedes-cla200-amboise-2.png", alt: "Preparation revente Mercedes CLA 200 AMG apres lavage main - carrosserie noire brillante effet miroir coup de coeur acheteur - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/31418520e_premium-exterieur-mercedes-cla200-amboise-3.png", alt: "Pack revente Mercedes CLA 200 avant nettoyage - face avant calandre AMG sale plastiques ternis poussiere - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/1abccfbb2_premium-exterieur-mercedes-cla200-amboise-4.png", alt: "Pack revente Mercedes CLA 200 apres renovation esthetique - face avant calandre AMG brillante phares nettoyes valorisation occasion - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/7363602b4_premium-exterieur-mercedes-cla200-amboise-5.jpg", alt: "Pack revente Mercedes CLA 200 avant traitement - capot noir terne traces calcaire et poussiere incrustees - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c635696a0_premium-exterieur-mercedes-cla200-amboise-6.jpg", alt: "Pack revente Mercedes CLA 200 apres lavage Safe Wash - capot noir brillant sans traces decontamination premium - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b17ebaa2e_premium-exterieur-mercedes-cla200-amboise-7.jpg", alt: "Pack revente Mercedes CLA 200 avant nettoyage - jante AMG 18 pouces tres encrasee poussiere de frein incrustee - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/163603c14_premium-exterieur-mercedes-cla200-amboise-8.jpg", alt: "Pack revente Mercedes CLA 200 apres decontamination jante - jante AMG 18 pouces propre et brillante poussiere frein eliminee - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/38562a5f5_premium-exterieur-mercedes-cla200-amboise-9.png", alt: "Pack revente Mercedes CLA 200 avant nettoyage - hayon et feux LED arriere sales traces eau preparation vente - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d81bf150d_premium-exterieur-mercedes-cla200-amboise-10.png", alt: "Pack revente Mercedes CLA 200 apres nettoyage exterieur - hayon et feux LED arriere brillants carrosserie noire impeccable - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/812680be5_preparation-revente-premium-interieur-mercedes-cla200-amboise-11.jpg", alt: "Preparation revente interieur Mercedes CLA 200 AMG avant nettoyage - habitacle conducteur cuirs sales tapis moquette encrase - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/79e076cb7_preparation-revente-premium-interieur-mercedes-cla200-amboise-12.jpg", alt: "Preparation revente interieur Mercedes CLA 200 AMG apres detailing - habitacle conducteur cuirs traites volant protege moquette propre - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/6cee966a9_preparation-revente-premium-interieur-mercedes-cla200-amboise-13.jpg", alt: "Soin cuirs Mercedes CLA 200 AMG avant nettoyage - tableau de bord aerateurs et colonne direction encrasses poussiere - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/93d5b768a_preparation-revente-premium-interieur-mercedes-cla200-amboise-14.jpg", alt: "Soin cuirs Mercedes CLA 200 AMG apres detailing - tableau de bord aerateurs depoussieres plastiques ravives aspect neuf - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/60b1a4db8_preparation-revente-premium-interieur-mercedes-cla200-amboise-15.jpg", alt: "Pack revente interieur Mercedes CLA 200 avant nettoyage - console centrale tres encrasee debris et poussiere incrustees - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/423585e87_preparation-revente-premium-interieur-mercedes-cla200-amboise-16.jpg", alt: "Pack revente interieur Mercedes CLA 200 apres nettoyage - console centrale degraissee aspect sortie concession premium - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f1a027d15_preparation-revente-premium-interieur-mercedes-cla200-amboise-17.jpg", alt: "Renovation esthetique Mercedes CLA 200 avant shampouinage - sieges arriere alcantara AMG surpiqures rouges sales taches - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ccd2aff48_preparation-revente-premium-interieur-mercedes-cla200-amboise-18.jpg", alt: "Renovation esthetique Mercedes CLA 200 apres shampouinage - sieges arriere alcantara AMG impeccables aspect neuf preparation vente - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/1e92b5807_preparation-revente-premium-interieur-mercedes-cla200-amboise-19.jpg", alt: "Pack revente Mercedes CLA 200 avant detailing - banquette arriere alcantara et cuir tres sale debris incrustees - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8fee5d5bb_preparation-revente-premium-interieur-mercedes-cla200-amboise-20.jpg", alt: "Pack revente Mercedes CLA 200 apres detailing - banquette arriere alcantara et cuir impeccable effet neuf coup de coeur acheteur - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/729d7e194_preparation-revente-premium-interieur-mercedes-cla200-amboise-21.jpg", alt: "Pack revente Mercedes CLA 200 avant nettoyage - coffre moquette sale et plastiques ternis preparation vente vehicule prestige - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/75accec23_preparation-revente-premium-interieur-mercedes-cla200-amboise-22.jpg", alt: "Pack revente Mercedes CLA 200 apres nettoyage coffre - moquette aspiree propre plastiques renoves valorisation occasion prestige - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/cbcc3fad3_preparation-revente-premium-interieur-mercedes-cla200-amboise-23.jpg", alt: "Soin cuirs Mercedes CLA 200 AMG avant nettoyage - cuir assise banquette arriere tache et sale surpiqures rouges ternies - King Kong Wash Amboise 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ac184b314_preparation-revente-premium-interieur-mercedes-cla200-amboise-24.jpg", alt: "Soin cuirs Mercedes CLA 200 AMG apres nettoyage - seuil Mercedes-Benz impeccable habitacle prestige remis a neuf preparation vente Amboise 37" },
    ],
  },
  {
    id: 33,
    category: ["interior", "before-after"],
    title: "Remise a Neuf Totale Minibus 9 Places - Association Village d Enfants",
    description: "Sauvetage extreme interieur vehicule collectif jamais entretenu · Elimination complete residus nourriture incrustees moquettes et recoins · Shampouinage intensif & detachage en profondeur des 9 sieges textiles · Desinfection totale et assainissement habitacle · Remise en service garantie environnement parfaitement sain enfants · Tours (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/537ed5eb8_desinfection-minibus-citroen-9-places-apres-tours-37-1.jpg", alt: "Desinfection minibus Citroen 9 places avant nettoyage - cabine conducteur plancher et tapis tres encrase residus nourriture incrustees usage collectif enfants - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8b4febb32_desinfection-minibus-citroen-9-places-apres-tours-37-1-6.jpg", alt: "Desinfection minibus Citroen 9 places apres nettoyage - tapis plastique conducteur impeccable desincruste remise a neuf totale habitacle collectif - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/1a3f386f6_desinfection-minibus-citroen-9-places-apres-tours-37-2.jpg", alt: "Desinfection minibus Citroen 9 places apres nettoyage complet - poste de conduite volant protege tableau de bord degraisse assainissement total - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d0cf98b29_desinfection-minibus-citroen-9-places-apres-tours-37-3.jpg", alt: "Desinfection minibus Citroen 9 places apres detailing - tableau de bord passager et compteur depoussieres nettoyage minutieux vapeur professionnel - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ca14ce663_desinfection-minibus-citroen-9-places-apres-tours-37-4.jpg", alt: "Desinfection minibus Citroen 9 places apres nettoyage - tableau de bord cote passager propre aerateurs nettoyes plastiques ravives remise a neuf - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/7ad6f90a6_desinfection-minibus-citroen-9-places-apres-tours-37-5.jpg", alt: "Desinfection minibus Citroen 9 places avant nettoyage - tapis plastique passager tres encrase residus nourriture incrustees usage intensif enfants quotidien - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/80904307a_desinfection-minibus-citroen-9-places-apres-tours-37-7.jpg", alt: "Desinfection minibus Citroen 9 places avant nettoyage - contre-porte conducteur encrasee plastiques et accoudoir tres sales vehicule collectif jamais entretenu - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/dca8ce7a8_desinfection-minibus-citroen-9-places-apres-tours-37-8.jpg", alt: "Desinfection minibus Citroen 9 places apres nettoyage - contre-porte conducteur nettoyee plastiques degraissage vapeur professionnel aspect neuf - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/4cb0b1b04_desinfection-minibus-citroen-9-places-apres-tours-37-9.jpg", alt: "Desinfection minibus Citroen 9 places avant nettoyage - sieges bi-place textiles gris tres taches aureoles nourriture usage intensif enfants - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c7740236e_desinfection-minibus-citroen-9-places-apres-tours-37-10.jpg", alt: "Desinfection minibus Citroen 9 places apres shampouinage intensif - sieges bi-place textiles gris impeccables detachage professionnel remise a neuf - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f2bea47a5_desinfection-minibus-citroen-9-places-apres-tours-37-11.jpg", alt: "Desinfection minibus Citroen 9 places avant nettoyage - habitacle grand volume sieges passagers multiples sales plancher encrase residus nourriture - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/498ad41a5_desinfection-minibus-citroen-9-places-apres-tours-37-12.jpg", alt: "Desinfection minibus Citroen 9 places apres nettoyage complet - habitacle grand volume 9 places remis a neuf sieges propres plancher nettoye sain enfants - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d901ebcbd_desinfection-minibus-citroen-9-places-apres-tours-37-13.jpg", alt: "Desinfection minibus Citroen 9 places avant nettoyage - coffre moquette tres sale residus nourriture incrustees debris accumules jamais entretenu - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/7d2e871dc_desinfection-minibus-citroen-9-places-apres-tours-37-14.jpg", alt: "Desinfection minibus Citroen 9 places apres nettoyage - coffre moquette et plancher nettoyes propres assainissement complet remise en service - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/551927638_desinfection-minibus-citroen-9-places-apres-tours-37-15.jpg", alt: "Desinfection minibus Citroen 9 places avant nettoyage - porte battante arriere encrasee joint sale interieur tres sale avant sauvetage extreme - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/e28efa721_desinfection-minibus-citroen-9-places-apres-tours-37-16.jpg", alt: "Desinfection minibus Citroen 9 places apres nettoyage - porte battante arriere propre nettoyee aspect neuf habitacle sain transfert nouvelle structure - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f2fdbbed2_desinfection-minibus-citroen-9-places-apres-tours-37-17.jpg", alt: "Desinfection minibus Citroen 9 places avant nettoyage - mecanisme porte arriere encrase boue et crasse incrustees annees sans entretien - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ac7db2e8d_desinfection-minibus-citroen-9-places-apres-tours-37-18.jpg", alt: "Desinfection minibus Citroen 9 places apres nettoyage - mecanisme porte arriere nettoye degraisse propre remise a neuf professionnel - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/9e01f2ae0_desinfection-minibus-citroen-9-places-apres-tours-37-19.jpg", alt: "Desinfection minibus Citroen 9 places avant nettoyage - charniere porte battante tres sale rouille et crasse accumulee vehicule collectif jamais entretenu - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b113b3ce9_desinfection-minibus-citroen-9-places-apres-tours-37-20.jpg", alt: "Desinfection minibus Citroen 9 places apres nettoyage complet - charniere porte arriere nettoyee habitacle totalement assaini sain remise en service enfants - King Kong Wash Tours 37" },
    ],
  },
  {
    id: 32,
    category: ["interior", "before-after"],
    title: "Remise a Neuf Utilitaire Artisan (Cabine & Arriere) - Opel",
    description: "Nettoyage approfondi outil de travail pour professionnel · Remise en etat complete cabine utilitaire pour artisan · Pressing & shampouinage intensif sieges textile tres encrasses apres chantier · Desincrustation vapeur plastiques cabine & console · Nettoyage lourd coffre et zone chargement apres chantier · Image de marque entreprise soignee · Professionnels & artisans Tours (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/a3069275f_lavage-interieur-vehicule-professionnel-opel-1.jpg", alt: "Lavage interieur vehicule professionnel Opel avant nettoyage - cabine conducteur tapis et moquette tres encrasee poussiere chantier debris incrustees - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3acefc119_lavage-interieur-vehicule-professionnel-opel-2.jpg", alt: "Lavage interieur vehicule professionnel Opel apres nettoyage - cabine conducteur impeccable volant protege tapis nettoye remise a neuf artisan - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c9432ce7c_lavage-interieur-vehicule-professionnel-opel-3.jpg", alt: "Lavage interieur vehicule professionnel Opel avant nettoyage - compteur et colonne de direction Opel Combo tres sale poussiere chantier incrustee - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/11aaae45c_lavage-interieur-vehicule-professionnel-opel-4.jpg", alt: "Lavage interieur vehicule professionnel Opel apres detailing vapeur - compteur et colonne direction depoussieres nettoyage professionnel vapeur - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d89640b91_lavage-interieur-vehicule-professionnel-opel-5.jpg", alt: "Lavage interieur vehicule professionnel Opel avant nettoyage - console centrale levier vitesses et aerateurs tres sales usage intensif chantier - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/649d9ca7b_lavage-interieur-vehicule-professionnel-opel-6.jpg", alt: "Lavage interieur vehicule professionnel Opel apres nettoyage - console centrale et levier vitesses degraisse plastiques ravives aspect neuf - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c6729aea2_lavage-interieur-vehicule-professionnel-opel-7.jpg", alt: "Lavage interieur vehicule professionnel Opel avant nettoyage - contre-porte conducteur Opel Combo encrasee plastiques et accoudoir tres sales chantier - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/56732b986_lavage-interieur-vehicule-professionnel-opel-8.jpg", alt: "Lavage interieur vehicule professionnel Opel apres nettoyage - contre-porte conducteur nettoyee plastiques depoussieres et degraissage vapeur professionnel - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f5fd1bb0c_lavage-interieur-vehicule-professionnel-opel-9.jpg", alt: "Lavage interieur vehicule professionnel Opel avant nettoyage - habitacle passager Opel Combo tres encrase poussiere chantier siege textile et plancher sales - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/4f20b52f4_lavage-interieur-vehicule-professionnel-opel-10.jpg", alt: "Lavage interieur vehicule professionnel Opel apres shampouinage - habitacle passager propre sieges textiles shampouines et moquette aspiree remise a neuf - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/a64cc6159_lavage-interieur-vehicule-professionnel-opel-11.jpg", alt: "Lavage interieur vehicule professionnel Opel avant nettoyage - tapis velours conducteur couvert poussiere chantier debris et salissures incrustees usage intensif - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/46475dada_lavage-interieur-vehicule-professionnel-opel-12.jpg", alt: "Lavage interieur vehicule professionnel Opel apres aspiration - tapis velours conducteur propre et nettoye poussiere chantier totalement eliminee - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/00b9cc8d5_lavage-interieur-vehicule-professionnel-opel-13.jpg", alt: "Lavage interieur vehicule professionnel Opel avant nettoyage - zone chargement arriere Opel Combo tres sale poussiere chantier et debris incrustees moquette - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b19225a81_lavage-interieur-vehicule-professionnel-opel-14.jpg", alt: "Lavage interieur vehicule professionnel Opel apres nettoyage - zone chargement arriere impeccable moquette aspiree plastiques parois nettoyes remise a neuf - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/7540a7f48_lavage-interieur-vehicule-professionnel-opel-15.jpg", alt: "Lavage interieur vehicule professionnel Opel avant nettoyage - parois laterales zone arriere fourgon Opel Combo tres encrasees poussiere chantier - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/29826425b_lavage-interieur-vehicule-professionnel-opel-16.jpg", alt: "Lavage interieur vehicule professionnel Opel apres nettoyage vapeur - parois laterales zone arriere nettoyees degraissees aspect professionnel remis a neuf - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/cf0d60900_lavage-interieur-vehicule-professionnel-opel-17.jpg", alt: "Lavage interieur vehicule professionnel Opel avant nettoyage - moquette zone chargement fourgon artisan tres sale poussiere chantier debris incrustees - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d6bb06e64_lavage-interieur-vehicule-professionnel-opel-18.jpg", alt: "Lavage interieur vehicule professionnel Opel apres nettoyage - moquette zone chargement aspiree et nettoyee poussiere chantier eliminee fourgon artisan remis a neuf - King Kong Wash Tours 37" },
    ],
  },
  {
    id: 7,
    category: ["interior", "before-after"],
    title: "Avant / Apres - Utilitaire Amboise",
    description: "Transformation complete de l habitacle - Nettoyage vapeur & detachage",
    photos: [
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a3229f44c124984f7a22fa/43524efc6_avant-apres-nettoyage-interieur-utilitaire-amboise-1.jpg",
      "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/83472c21a_avant-apres-nettoyage-interieur-utilitaire-amboise-2.jpg",
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a3229f44c124984f7a22fa/cb564d475_avant-apres-nettoyage-interieur-utilitaire-amboise-3.jpg",
      "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/fd605bb0e_avant-apres-nettoyage-interieur-utilitaire-amboise-4.jpg",
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a3229f44c124984f7a22fa/d5e343701_avant-apres-nettoyage-interieur-utilitaire-amboise-5.jpg",
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a3229f44c124984f7a22fa/744c0c819_avant-apres-nettoyage-interieur-utilitaire-amboise-6.jpg",
      "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/e59663bd9_avant-apres-nettoyage-interieur-utilitaire-amboise-7.jpg",
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a3229f44c124984f7a22fa/d93c5caf8_avant-apres-nettoyage-interieur-utilitaire-amboise-8.jpg",
    ],
  },
  {
    id: 11,
    category: "interior",
    title: "Renovation Interieure Complete - MG Animalerie",
    description: "Remise a neuf complete habitacle MG · Soin et traitement approfondi des cuirs nettoyage & nourrissage · Pressing en profondeur des textiles sieges & moquettes · Nettoyage vapeur passages de porte & plastiques · Desinfection ozone assainissement total · Amboise (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f2b7d6411_apres-renovation-interieure-mg-animalerie-habitacle-complet-amboise-1.jpg", alt: "Apres renovation interieure complete MG animalerie - habitacle propre et desinfecte - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ce5adc8d5_apres-renovation-interieure-mg-animalerie-shampouinage-textile-amboise-2.jpg", alt: "Apres shampouinage textile et detachage en profondeur MG animalerie - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/57266e7ef_apres-renovation-interieure-mg-animalerie-plastic-amboise-3.jpg", alt: "Apres nettoyage vapeur plastiques interieurs MG animalerie - detailing automobile Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/9393db36d_apres-renovation-interieure-mg-animalerie-habitacle-complet-amboise-4.jpg", alt: "Habitacle complet MG apres renovation interieure - nettoyage professionnel King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/79f048edc_apres-renovation-interieure-mg-animalerie-habitacle-complet-amboise-5.jpg", alt: "Renovation interieure MG animalerie - sieges arriere et moquette apres nettoyage Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/373a765a6_apres-renovation-interieure-mg-animalerie-cuir-amboise-6.jpg", alt: "Soin et renovation cuir MG animalerie - nettoyage et nourrissage cuirs King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/5ed9431b4_apres-renovation-interieure-mg-animalerie-coffre-complet-amboise-7.jpg", alt: "Coffre MG animalerie apres renovation interieure complete - desinfection ozone King Kong Wash Amboise" },
    ],
  },
  {
    id: 31,
    category: ["exterior", "before-after"],
    title: "Traitement & Dressing Pneumatique Haute Finition - Mercedes-Benz",
    description: "Renovation complete pneumatiques & jantes · Premaquillage technique nettoyant APC & canon a mousse · Decontamination ferreuse intensive jantes · Lavage manuel de finition · Application dressing pneumatique premium fini noir profond satine et durable · Tours (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/52d98aa0e_dressing-pneu-brillant-satine-mercedes-apres-tours-1.jpg", alt: "Dressing pneu brillant satine Mercedes apres traitement - jante alliage M noire et pneu Michelin Pilot Sport dresse noir profond satine - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/742e94a89_dressing-pneu-brillant-satine-mercedes-apres-tours-2.jpg", alt: "Dressing pneu brillant satine Mercedes apres application - flanc pneu Michelin avant apres contraste saisissant dressing premium satine durable - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/402e69c77_dressing-pneu-brillant-satine-mercedes-apres-tours-3.jpg", alt: "Dressing pneu brillant satine Mercedes apres nettoyage - jante alliage M noire brillante decontamination ferreuse et pneu dresse aspect premium - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/005c2b589_dressing-pneu-brillant-satine-mercedes-apres-tours-4.jpg", alt: "Dressing pneu brillant satine Mercedes avant intervention - jante alliage M terne et pneu Michelin Pilot Sport sans traitement poussiere de frein - King Kong Wash Tours" },
    ],
  },
  {
    id: 29,
    category: ["interior", "before-after"],
    title: "Detachage Sieges & Grand Depoussierage - Dacia Jogger",
    description: "Shampouinage & detachage cible sieges textile · Elimination aureoles et taches du quotidien · Grand depoussierage minutieux habitacle familial 5 places · Aspiration en profondeur tapis & moquettes · Amboise (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f2a1ee59b_nettoyage-interieur-siege-tres-sale-tache-amboise-1.jpg", alt: "Nettoyage interieur siege tres sale tache Dacia Jogger avant intervention - habitacle conducteur tapis Jogger tres encrase debris et terre - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8dddc3d44_nettoyage-interieur-siege-tres-sale-tache-amboise-2.jpg", alt: "Nettoyage interieur siege tres sale tache Dacia Jogger apres detailing - habitacle conducteur propre volant protege tapis aspire - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/726d00130_nettoyage-interieur-siege-tres-sale-tache-amboise-3.jpg", alt: "Nettoyage interieur siege tres sale tache Dacia Jogger avant nettoyage - siege passager textile tache et moquette plancher sale debris incrustees - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d48e30598_nettoyage-interieur-siege-tres-sale-tache-amboise-4.jpg", alt: "Nettoyage interieur siege tres sale tache Dacia Jogger apres shampouinage - siege passager textile impeccable et moquette aspiree propre - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b2f9dd39c_nettoyage-interieur-siege-tres-sale-tache-amboise-5.jpg", alt: "Nettoyage interieur siege tres sale tache Dacia Jogger avant nettoyage - tapis velours arriere tres encrase debris et miettes incrustees grand volume familial - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c69d3844c_nettoyage-interieur-siege-tres-sale-tache-amboise-6.jpg", alt: "Nettoyage interieur siege tres sale tache Dacia Jogger apres aspiration - tapis velours arriere propre aspire en profondeur - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b23f9a86b_nettoyage-interieur-siege-tres-sale-tache-amboise-7.jpg", alt: "Nettoyage interieur siege tres sale tache Dacia Jogger avant nettoyage - moquette 3eme rangee tres sale debris et sable incrustees plancher familial - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/dba544b93_nettoyage-interieur-siege-tres-sale-tache-amboise-8.jpg", alt: "Nettoyage interieur siege tres sale tache Dacia Jogger apres nettoyage - moquette 3eme rangee impeccable aspiree en profondeur - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d0e33e081_nettoyage-interieur-siege-tres-sale-tache-amboise-9.jpg", alt: "Nettoyage interieur siege tres sale tache Dacia Jogger avant nettoyage - banquette arriere textile tres sale avec siege rehausseur enfant et debris moquette - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c6549cf3d_nettoyage-interieur-siege-tres-sale-tache-amboise-10.jpg", alt: "Nettoyage interieur siege tres sale tache Dacia Jogger apres detachage et aspiration - banquette arriere textile shampouinee impeccable habitacle familial remis a neuf - King Kong Wash Amboise" },
    ],
  },
  {
    id: 28,
    category: ["exterior", "before-after"],
    title: "Preparation Esthetique Revente - Lavage Exterieur Opel",
    description: "Pack Special Revente Exterieur · Lavage main Safe Wash effet miroir · Decontamination carrosserie · Nettoyage approfondi jantes & passages de roues · Dressing plastiques exterieurs & pneus · Tours (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/543e4b376_lavage-carrosserie-occasion-opel-tours-37-1.jpg", alt: "Lavage carrosserie occasion Opel apres pack revente exterieur - vue trois quarts avant carrosserie blanche brillante lavage main Safe Wash effet miroir - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f15674f72_lavage-carrosserie-occasion-opel-tours-37-2.jpg", alt: "Lavage carrosserie occasion Opel apres detailing - flanc lateral carrosserie blanche brillante sans traces decontamination preparation vente - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/da8420e1b_lavage-carrosserie-occasion-opel-tours-37-3.jpg", alt: "Lavage carrosserie occasion Opel en cours - enjoliveur jante nettoyage mousse active decontamination pack revente exterieur - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/a3d1b1f95_lavage-carrosserie-occasion-opel-tours-37-4.jpg", alt: "Lavage carrosserie occasion Opel apres nettoyage - enjoliveur jante propre et pneu dresse dressing plastiques exterieurs pack revente - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/fd24380e9_lavage-carrosserie-occasion-opel-tours-37-5.jpg", alt: "Lavage carrosserie occasion Opel avant nettoyage - toit blanc avec poussiere incrustee et jonc de toit terne preparation vente - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d54423a2e_lavage-carrosserie-occasion-opel-tours-37-6.jpg", alt: "Lavage carrosserie occasion Opel apres nettoyage - toit blanc impeccable et jonc de toit nettoye brillant effet miroir preparation occasion - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3c65ade92_lavage-carrosserie-occasion-opel-tours-37-7.jpg", alt: "Lavage carrosserie occasion Opel avant nettoyage - pare-chocs arriere sale plastique terne bas de caisse encrase preparation revente - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/5fbf326ac_lavage-carrosserie-occasion-opel-tours-37-8.jpg", alt: "Lavage carrosserie occasion Opel en cours - hayon et pare-chocs nettoyage savonnage minutieux lavage main pack revente - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/55902e6c7_lavage-carrosserie-occasion-opel-tours-37-9.jpg", alt: "Lavage carrosserie occasion Opel avant nettoyage - flanc lateral bas de caisse terne et encrase preparation vente occasion - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ec19d2f01_lavage-carrosserie-occasion-opel-tours-37-10.jpg", alt: "Lavage carrosserie occasion Opel apres detailing - flanc lateral brillant carrosserie blanche aspect sortie concession coup de coeur acheteur - King Kong Wash Tours 37" },
    ],
  },
  {
    id: 27,
    category: "interior",
    title: "Preparation Esthetique Interieure pour Revente - Opel",
    description: "Pack Special Revente Interieur · Aspiration minutieuse habitacle & coffre · Depoussierage grilles aeration & plastiques · Vitrages interieurs sans traces · Rafraichissement global presentation occasion · Tours (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/592606c9a_nettoyage-habitacle-occasion-opel-tours-37-1.jpg", alt: "Nettoyage habitacle occasion Opel avant intervention - poste de conduite encrase tapis moquette sale preparation vente - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/7226f6b3a_nettoyage-habitacle-occasion-opel-tours-37-2.jpg", alt: "Nettoyage habitacle occasion Opel apres detailing - habitacle conducteur propre volant protege tapis aspire pack revente - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/23414738d_nettoyage-habitacle-occasion-opel-tours-37-3.jpg", alt: "Nettoyage habitacle occasion Opel avant - console centrale et ecran tactile encrasses aerations sales preparation revente - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/839ad9bff_nettoyage-habitacle-occasion-opel-tours-37-4.jpg", alt: "Nettoyage habitacle occasion Opel apres nettoyage - console centrale et ecran tactile depoussieres aerations nettes brillantes - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/7ff90e9bb_nettoyage-habitacle-occasion-opel-tours-37-5.jpg", alt: "Nettoyage habitacle occasion Opel avant - moquette passager tres sale debris incrustees siege arriere encrase - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/9da53a8fe_nettoyage-habitacle-occasion-opel-tours-37-6.jpg", alt: "Nettoyage habitacle occasion Opel apres aspiration - moquette passager impeccable tapis velours aspire et propre - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3747b2a3e_nettoyage-habitacle-occasion-opel-tours-37-7.jpg", alt: "Nettoyage habitacle occasion Opel avant - dossier siege conducteur tache et moquette plancher sale avant detailing - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/845399f30_nettoyage-habitacle-occasion-opel-tours-37-8.jpg", alt: "Nettoyage habitacle occasion Opel apres detailing - dossier siege conducteur nettoye et moquette aspiree propre revente - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8423a4817_nettoyage-habitacle-occasion-opel-tours-37-9.jpg", alt: "Nettoyage habitacle occasion Opel avant - banquette arriere textile et moquette arriere tres sales preparation vente - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8dd409b42_nettoyage-habitacle-occasion-opel-tours-37-10.jpg", alt: "Nettoyage habitacle occasion Opel apres nettoyage - banquette arriere textile propre et moquette aspiree impeccable occasion - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d4befbb71_nettoyage-habitacle-occasion-opel-tours-37-11.jpg", alt: "Nettoyage habitacle occasion Opel avant - coffre avec tapis sales et debris incrustees moquette encrasee preparation revente - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/7e38f95e8_nettoyage-habitacle-occasion-opel-tours-37-12.jpg", alt: "Nettoyage habitacle occasion Opel apres aspiration coffre - moquette coffre propre tapis aspires effet sortie concession - King Kong Wash Tours 37" },
    ],
  },
  {
    id: 26,
    category: ["exterior", "before-after"],
    title: "Coup d Eclat Carrosserie - Lavage Main & Decontamination - Audi A4 Break",
    description: "Lavage main Safe Wash decontamination · Carrosserie noire brillante sans micro-rayures · Jantes alliage nettoyees · Finition premium vehicule prestige · Tours (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3db0a08ed_lavage-carrosserie-audi-a4-brillante-apres-tours-37-1.png", alt: "Lavage carrosserie Audi A4 Break avant nettoyage - capot noir terni poussiere et traces usage quotidien - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/285b389b7_lavage-carrosserie-audi-a4-brillante-apres-tours-37-2.jpg", alt: "Lavage carrosserie Audi A4 Break apres lavage main - capot noir brillant decontamination sans micro-rayures - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d6478d2cf_lavage-carrosserie-audi-a4-brillante-apres-tours-37-3.png", alt: "Lavage carrosserie Audi A4 Break avant nettoyage - hayon et feux arriere sales avec traces eau et poussiere - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/84cea6d7e_lavage-carrosserie-audi-a4-brillante-apres-tours-37-4.png", alt: "Lavage carrosserie Audi A4 Break apres nettoyage - hayon et feux arriere brillants carrosserie noire impeccable - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/bfc7aa626_lavage-carrosserie-audi-a4-brillante-apres-tours-37-5.jpg", alt: "Lavage carrosserie Audi A4 Break avant nettoyage - face avant et grille sale calandre encrasee - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/af775cfc1_lavage-carrosserie-audi-a4-brillante-apres-tours-37-6.png", alt: "Lavage carrosserie Audi A4 Break apres lavage main - face avant brillante calandre et phares nettoyes eclat premium - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/6b51592db_lavage-carrosserie-audi-a4-brillante-apres-tours-37-7.jpg", alt: "Lavage carrosserie Audi A4 Break avant nettoyage - flanc lateral sale et jante alliage encrasee frein poussiere - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/fe92b8792_lavage-carrosserie-audi-a4-brillante-apres-tours-37-8.jpg", alt: "Lavage carrosserie Audi A4 Break apres nettoyage - flanc lateral noir brillant et jante alliage propre decontaminee - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/9966ca212_lavage-carrosserie-audi-a4-brillante-apres-tours-37-9.jpg", alt: "Lavage carrosserie Audi A4 Break avant nettoyage - feux arriere sales et badge A4 terni poussiere - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/9dd56b2c2_lavage-carrosserie-audi-a4-brillante-apres-tours-37-10.jpg", alt: "Lavage carrosserie Audi A4 Break apres nettoyage - feux LED arriere brillants et badge A4 impeccable finition premium - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/10d794e5d_lavage-carrosserie-audi-a4-brillante-apres-tours-37-11.jpg", alt: "Lavage carrosserie Audi A4 Break avant nettoyage - jante alliage 17 pouces avec poussiere de frein incrustee - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d0031f082_lavage-carrosserie-audi-a4-brillante-apres-tours-37-12.jpg", alt: "Lavage carrosserie Audi A4 Break apres nettoyage - jante alliage 17 pouces propre et brillante poussiere frein eliminee - King Kong Wash Tours 37" },
    ],
  },
  {
    id: 25,
    category: ["interior", "before-after"],
    title: "Coup d Eclat & Preparation Vente - Volkswagen Polo",
    description: "Pack Special Revente citadine · Depoussierage soigne & aspiration complete · Lavage minutieux habitacle · Rafraichissement tablettes de bord, sieges & moquettes · Effet sortie de concession · Poce-sur-Cisse (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c0762359a_lavage-esthetique-citadine-poce-sur-cisse-1.jpg", alt: "Lavage esthetique citadine Volkswagen Polo avant nettoyage - habitacle conducteur tapis et moquette sales preparation vente - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b1a269a49_lavage-esthetique-citadine-poce-sur-cisse-2.jpg", alt: "Lavage esthetique citadine Volkswagen Polo apres nettoyage - habitacle conducteur protege volant emballe moquette propre - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/9020822f4_lavage-esthetique-citadine-poce-sur-cisse-3.jpg", alt: "Lavage esthetique citadine Volkswagen Polo Allstar avant nettoyage - tapis velours conducteur sale et debris incrustees - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8087db71c_lavage-esthetique-citadine-poce-sur-cisse-4.jpg", alt: "Lavage esthetique citadine Volkswagen Polo apres aspiration - tapis velours conducteur propre et pedales aluminium nettes - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f1da5fb18_lavage-esthetique-citadine-poce-sur-cisse-5.jpg", alt: "Lavage esthetique citadine Volkswagen Polo avant nettoyage - volant et tableau de bord sales preparation revente occasion - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8ecf9d32e_lavage-esthetique-citadine-poce-sur-cisse-6.jpg", alt: "Lavage esthetique citadine Volkswagen Polo apres detailing - volant protege et tableau de bord nettoye effet concession - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/85868bfe3_lavage-esthetique-citadine-poce-sur-cisse-7.jpg", alt: "Lavage esthetique citadine Volkswagen Polo avant nettoyage - console centrale et ecran tactile tres sales preparation vente - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/4ccd809ff_lavage-esthetique-citadine-poce-sur-cisse-8.jpg", alt: "Lavage esthetique citadine Volkswagen Polo apres nettoyage - console centrale et ecran tactile depoussieres brillants - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/45e021e2c_lavage-esthetique-citadine-poce-sur-cisse-9.jpg", alt: "Lavage esthetique citadine Volkswagen Polo avant nettoyage - contre-porte conducteur et commandes de vitres encrasses - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/042c66ad1_lavage-esthetique-citadine-poce-sur-cisse-10.jpg", alt: "Lavage esthetique citadine Volkswagen Polo apres nettoyage - contre-porte conducteur degraissee et plastiques nettoyes - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/25949983a_lavage-esthetique-citadine-poce-sur-cisse-11.jpg", alt: "Lavage esthetique citadine Volkswagen Polo avant nettoyage - habitacle passager avec tapis sale et siege textile terne - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ff4217c4f_lavage-esthetique-citadine-poce-sur-cisse-12.jpg", alt: "Lavage esthetique citadine Volkswagen Polo apres nettoyage - habitacle passager propre siege textile aspire et tapis nettoye - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/edf868b91_lavage-esthetique-citadine-poce-sur-cisse-13.jpg", alt: "Lavage esthetique citadine Volkswagen Polo avant nettoyage - sieges arriere textiles ternes et tapis moquette sale - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/0dfe187af_lavage-esthetique-citadine-poce-sur-cisse-14.jpg", alt: "Lavage esthetique citadine Volkswagen Polo apres nettoyage - sieges arriere textiles aspires et moquette propre preparation vente - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/4b5ec3d53_lavage-esthetique-citadine-poce-sur-cisse-15.jpg", alt: "Lavage esthetique citadine Volkswagen Polo avant nettoyage - banquette arriere textile sale et moquette encrasee - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/da1f6d1a3_lavage-esthetique-citadine-poce-sur-cisse-16.jpg", alt: "Lavage esthetique citadine Volkswagen Polo apres nettoyage - banquette arriere textile impeccable moquette aspiree eclat d origine - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c28ddce5a_lavage-esthetique-citadine-poce-sur-cisse-17.jpg", alt: "Lavage esthetique citadine Volkswagen Polo avant nettoyage - coffre moquette sale et debris incrustees preparation revente - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/559fcc6fa_lavage-esthetique-citadine-poce-sur-cisse-18.jpg", alt: "Lavage esthetique citadine Volkswagen Polo apres nettoyage - coffre moquette aspiree et propre effet sortie concession - King Kong Wash Poce-sur-Cisse" },
    ],
  },
  {
    id: 23,
    category: "interior",
    title: "Preparation Vente Interieur Premium - Peugeot 208 GT Line",
    description: "Pack Special Revente Interieur · Soin selleries semi-cuir surpiqures GT Line · Aspiration moquettes epaisses · Depoussierage i-Cockpit effet sortie concession · Amboise (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/5669ebee1_preparation-vente-interieur-cuir-208-gt-line-amboise-1.jpg", alt: "Preparation vente interieur cuir Peugeot 208 GT Line apres detailing - siege semi-cuir surpiqures et volant nettoyes seuil Peugeot impeccable - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f6fbf2d40_preparation-vente-interieur-cuir-208-gt-line-amboise-2.jpg", alt: "Preparation vente interieur cuir Peugeot 208 GT Line - volant GT Line surpiqures jaunes nettoye et i-Cockpit depoussierage - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/bef753fd6_preparation-vente-interieur-cuir-208-gt-line-amboise-3.jpg", alt: "Preparation vente interieur cuir Peugeot 208 GT Line - i-Cockpit et tableau de bord carbone nettoyes effet sortie concession - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8244fdfe3_preparation-vente-interieur-cuir-208-gt-line-amboise-4.jpg", alt: "Preparation vente interieur cuir Peugeot 208 GT Line - console centrale ecran tactile et levier vitesses nettoyes brillants - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/738b0829d_preparation-vente-interieur-cuir-208-gt-line-amboise-5.jpg", alt: "Preparation vente interieur cuir Peugeot 208 GT Line - siege conducteur semi-cuir et moquette epaisse aspires valorisation revente - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/be2eee45b_preparation-vente-interieur-cuir-208-gt-line-amboise-6.jpg", alt: "Preparation vente interieur cuir Peugeot 208 GT Line - siege arriere semi-cuir et moquette nettoyes pack revente premium - King Kong Wash Amboise" },
    ],
  },
  {
    id: 24,
    category: ["interior", "before-after"],
    title: "Sauvetage Extreme & Preparation Retour Leasing - Dacia",
    description: "Preparation LOA/LLD pour eviter penalites · Extraction boue et terre incrustees moquettes · Suppression chewing-gum · Shampouinage intensif textiles sieges · Remise a neuf complete habitacle · Tours (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/1ca826dec_preparation-retour-leasing-dacia-apres-tours-37-1.jpg", alt: "Preparation retour leasing Dacia avant nettoyage - habitacle conducteur avec boue incrustee tapis et siege encrase - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8fc30b27a_preparation-retour-leasing-dacia-apres-tours-37-2.jpg", alt: "Preparation retour leasing Dacia apres nettoyage - habitacle conducteur impeccable volant protege tapis propre retour LOA - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/924cc64a0_preparation-retour-leasing-dacia-apres-tours-37-3.jpg", alt: "Preparation retour leasing Dacia avant intervention - tableau de bord et plancher conducteur couverts de boue - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/47781ccd1_preparation-retour-leasing-dacia-apres-tours-37-4.jpg", alt: "Preparation retour leasing Dacia apres detailing - tableau de bord nettoye et moquette plancher propre retour LLD - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/a30bf955d_preparation-retour-leasing-dacia-apres-tours-37-5.jpg", alt: "Preparation retour leasing Dacia avant - tapis plastique conducteur recouvert de boue et terre incrustees campagne - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/1822059df_preparation-retour-leasing-dacia-apres-tours-37-6.jpg", alt: "Preparation retour leasing Dacia apres nettoyage - tapis plastique conducteur impeccable boue totalement eliminee - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/7162f883c_preparation-retour-leasing-dacia-apres-tours-37-7.jpg", alt: "Preparation retour leasing Dacia avant - console centrale tres encrasee chewing-gum et debris boue incrustee - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/33fb63ec2_preparation-retour-leasing-dacia-apres-tours-37-8.jpg", alt: "Preparation retour leasing Dacia apres nettoyage - console centrale degraissee et chewing-gum elimines aspect neuf - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3b544a66a_preparation-retour-leasing-dacia-apres-tours-37-9.jpg", alt: "Preparation retour leasing Dacia avant - tapis plastique arriere couvert de boue et terre - sauvetage extreme interieur Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b2367e26d_preparation-retour-leasing-dacia-apres-tours-37-10.jpg", alt: "Preparation retour leasing Dacia apres detailing - tapis plastique arriere propre et moquette aspiree - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/0c5888370_preparation-retour-leasing-dacia-apres-tours-37-11.jpg", alt: "Preparation retour leasing Dacia avant - banquette arriere textile tres tachee boue et salissures extremes - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3982f5c55_preparation-retour-leasing-dacia-apres-tours-37-12.jpg", alt: "Preparation retour leasing Dacia apres shampouinage intensif - banquette arriere textile impeccable aspect origine - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/bf44b593c_preparation-retour-leasing-dacia-apres-tours-37-13.jpg", alt: "Preparation retour leasing Dacia avant - sieges arriere encrasees boue incrustee campagne tapis sale - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/70ccec383_preparation-retour-leasing-dacia-apres-tours-37-14.jpg", alt: "Preparation retour leasing Dacia apres nettoyage - sieges arriere et habitacle impeccables tapis propre retour LOA - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/0f75d4f1c_preparation-retour-leasing-dacia-apres-tours-37-15.jpg", alt: "Preparation retour leasing Dacia avant - tapis plastique arriere droit boue et debris incrustees - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c03c55eaf_preparation-retour-leasing-dacia-apres-tours-37-16.jpg", alt: "Preparation retour leasing Dacia apres nettoyage - tapis plastique arriere droit propre et moquette nettoyee - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/899ab80e3_preparation-retour-leasing-dacia-apres-tours-37-17.jpg", alt: "Preparation retour leasing Dacia avant - coffre recouvert de boue et debris etat critique retour campagne - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/75c568877_preparation-retour-leasing-dacia-apres-tours-37-18.jpg", alt: "Preparation retour leasing Dacia apres nettoyage - coffre impeccable tapis propre remis a neuf retour LOA LLD - King Kong Wash Tours 37" },
    ],
  },
  {
    id: 22,
    category: ["interior", "before-after"],
    title: "Preparation Esthetique Interieure pour Revente - Citroen C3 Cactus",
    description: "Pack Special Revente Interieur uniquement · Nettoyage complet habitacle Citroen C3 Cactus · Soin Airbumps & plastiques caracteristiques interieurs · Aspiration moquettes & sieges · Valorisation occasion avant vente · Amboise (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d16f19b37_preparation-vente-auto-citroen-c3-cactus-amboise-1.jpg", alt: "Preparation vente auto Citroen C3 Cactus apres detailing - siege cuir conducteur nettoye tableau de bord et volant impeccables - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/42ca4cbf2_preparation-vente-auto-citroen-c3-cactus-amboise-2.jpg", alt: "Preparation vente auto Citroen C3 Cactus - aeration et tableau de bord degraisse compteur numerique propre - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/9d8526f8a_preparation-vente-auto-citroen-c3-cactus-amboise-3.jpg", alt: "Preparation vente auto Citroen C3 Cactus - volant et commandes nettoyes pack revente habitacle impeccable - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/34b1c02a2_preparation-vente-auto-citroen-c3-cactus-amboise-4.jpg", alt: "Preparation vente auto Citroen C3 Cactus - seuil de porte logo Citroen et moquette impeccables apres detailing - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c6e3796aa_preparation-vente-auto-citroen-c3-cactus-amboise-5.jpg", alt: "Preparation vente auto Citroen C3 Cactus - console centrale et accoudoir degraisse et brillants pack revente - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ffbe8c3bc_preparation-vente-auto-citroen-c3-cactus-amboise-6.jpg", alt: "Preparation vente auto Citroen C3 Cactus - ecran tactile et aerations brillants nettoyage interieur professionnel - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/dd8373bd0_preparation-vente-auto-citroen-c3-cactus-amboise-7.jpg", alt: "Preparation vente auto Citroen C3 Cactus - habitacle passager siege cuir et plancher moquette impeccables - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c54d59a64_preparation-vente-auto-citroen-c3-cactus-amboise-8.jpg", alt: "Preparation vente auto Citroen C3 Cactus - contre-porte nettoyee accoudoir traite et seuil propre avant revente - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ab0d03fc2_preparation-vente-auto-citroen-c3-cactus-amboise-9.jpg", alt: "Preparation vente auto Citroen C3 Cactus - banquette arriere nettoyee sieges et moquette aspires pack revente - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f6432d97b_preparation-vente-auto-citroen-c3-cactus-amboise-10.jpg", alt: "Preparation vente auto Citroen C3 Cactus - sieges arriere et plancher nettoyes valorisation vehicule occasion - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b7a819612_preparation-vente-auto-citroen-c3-cactus-amboise-11.jpg", alt: "Preparation vente auto Citroen C3 Cactus - coffre moquette propre et plastiques renoves aspect neuf - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/9746d82b7_preparation-vente-auto-citroen-c3-cactus-amboise-12.jpg", alt: "Preparation vente interieur Citroen C3 Cactus - Airbumps interieurs et plastiques soignes pack revente - King Kong Wash Amboise" },
    ],
  },
  {
    id: 21,
    category: ["interior", "before-after"],
    title: "Sauvetage Interieur Extreme - Boue et Taches - Berline Fiat",
    description: "Detachage intensif & shampouinage textiles sieges/banquettes/garnitures · Extraction boue et terre incrustees tapis & moquettes · Degraissage & renovation plastiques interieurs · Tours (37)",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/cd13a47fc_detachage-sieges-textile-fiat-apres-tours-37-1.jpg", alt: "Detachage sieges textile Fiat avant intervention - habitacle tres encrase tapis boue et textiles taches - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/491511c49_detachage-sieges-textile-fiat-apres-tours-37-1-7.jpg", alt: "Detachage sieges textile Fiat apres shampouinage - siege conducteur textile propre et tapis nettoye - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/6cbcc35f2_detachage-sieges-textile-fiat-apres-tours-37-2.jpg", alt: "Detachage sieges textile Fiat apres traitement - habitacle assaini volant protege en cours de nettoyage - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c9dd4e53a_detachage-sieges-textile-fiat-apres-tours-37-3.jpg", alt: "Sauvetage interieur Fiat avant nettoyage - tapis plastique recouvert de boue incrustee cote passager - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8442b45f7_detachage-sieges-textile-fiat-apres-tours-37-4.jpg", alt: "Sauvetage interieur Fiat apres nettoyage complet - siege passager detache et tapis propre - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/cb0d8a0ca_detachage-sieges-textile-fiat-apres-tours-37-5.jpg", alt: "Tapis plastique Fiat avant extraction boue - tapis conducteur recouvert de terre et boue incrustees - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/69f1c10a7_detachage-sieges-textile-fiat-apres-tours-37-6.jpg", alt: "Tapis plastique Fiat apres nettoyage haute pression - tapis conducteur impeccable boue totalement eliminee - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/db6abff5a_detachage-sieges-textile-fiat-apres-tours-37-8.jpg", alt: "Siege conducteur Fiat apres detachage intensif - textile shampouine et garnitures plastiques nettoyees - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/dced4f3c1_detachage-sieges-textile-fiat-apres-tours-37-9.jpg", alt: "Contre-porte Fiat avant nettoyage - plastiques tres encrasses boue incrustee bas de porte - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d175f1b90_detachage-sieges-textile-fiat-apres-tours-37-10.jpg", alt: "Contre-porte Fiat apres degraissage et renovation plastiques - bas de porte propre aspect neuf - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/91855ba5c_detachage-sieges-textile-fiat-apres-tours-37-11.jpg", alt: "Volant Fiat avant nettoyage - poste de conduite encrase tapis boue avant detailing intensif - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d5e97bde3_detachage-sieges-textile-fiat-apres-tours-37-12.jpg", alt: "Volant Fiat protege en cours de detailing - habitacle en cours de sauvetage nettoyage extreme - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/87f169e5f_detachage-sieges-textile-fiat-apres-tours-37-13.jpg", alt: "Console centrale Fiat avant nettoyage - selecteur et plastiques interieurs tres encrasses boue - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/a4433f177_detachage-sieges-textile-fiat-apres-tours-37-14.jpg", alt: "Console centrale Fiat apres degraissage complet - selecteur propre et plastiques renoves - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ecd87ea3f_detachage-sieges-textile-fiat-apres-tours-37-15.jpg", alt: "Banquette arriere Fiat avant nettoyage - sieges arriere textiles taches et tapis boue incrustees - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/8d768b205_detachage-sieges-textile-fiat-apres-tours-37-16.jpg", alt: "Banquette arriere Fiat apres detachage intensif - textiles propres et tapis nettoyes - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b43258a98_detachage-sieges-textile-fiat-apres-tours-37-17.jpg", alt: "Sieges arriere Fiat avant sauvetage interieur - banquette tres tachee boue et terre incrustees - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/324d86189_detachage-sieges-textile-fiat-apres-tours-37-18.jpg", alt: "Sieges arriere Fiat apres shampouinage intensif - banquette textile impeccable resultat sauvetage - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/447ed1566_detachage-sieges-textile-fiat-apres-tours-37-19.jpg", alt: "Tapis arriere Fiat avant extraction boue - tapis plastique arriere recouvert de boue et terre - King Kong Wash Tours 37" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/10830800b_detachage-sieges-textile-fiat-apres-tours-37-20.jpg", alt: "Tapis arriere Fiat apres nettoyage extreme - tapis plastique propre boue totalement eliminee - King Kong Wash Tours 37" },
    ],
  },
  {
    id: 19,
    category: ["interior", "before-after"],
    title: "Renovation Interieure et Soin des Plastiques Taches - Peugeot 5008",
    description: "Nettoyage approfondi habitacle familial · Elimination taches incrustees plastiques interieurs · Degraissage portieres, dossiers & garnitures · Protection ravivante · Tours",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/7a7f1a6d6_nettoyage-plastique-tache-5008-apres-tours-1.jpg", alt: "Nettoyage plastique tache Peugeot 5008 avant intervention - plancher conducteur encrase et tapis sale - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/4703de3d6_nettoyage-plastique-tache-5008-apres-tours-2.jpg", alt: "Nettoyage plastique tache Peugeot 5008 apres detailing - siege conducteur et habitacle propres - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/6a3b02576_nettoyage-plastique-tache-5008-apres-tours-3.jpg", alt: "Console centrale Peugeot 5008 avant nettoyage - ecran tactile et plastiques tres taches - detailing habitacle Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/707af36d9_nettoyage-plastique-tache-5008-apres-tours-4.jpg", alt: "Console centrale Peugeot 5008 apres degraissage complet - plastiques ravives et protection appliquee - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b6ce2c30b_nettoyage-plastique-tache-5008-apres-tours-5.jpg", alt: "Contre-porte conducteur Peugeot 5008 avant nettoyage - plastiques taches et garniture encrasee - detailing interieur Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ad90d5c08_nettoyage-plastique-tache-5008-apres-tours-6.jpg", alt: "Contre-porte conducteur Peugeot 5008 apres nettoyage - plastiques detaches surpiqures nettes - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ec6ed33d3_nettoyage-plastique-tache-5008-apres-tours-7.jpg", alt: "Habitacle passager Peugeot 5008 avant detailing - siege et plancher tres sales - nettoyage interieur SUV familial Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/a463a903c_nettoyage-plastique-tache-5008-apres-tours-8.jpg", alt: "Habitacle passager Peugeot 5008 apres nettoyage complet - siege et plastiques propres - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b0209773b_nettoyage-plastique-tache-5008-apres-tours-9.jpg", alt: "Banquette arriere Peugeot 5008 avant nettoyage - sieges familiaux encrases - detailing Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/54d0ead9f_nettoyage-plastique-tache-5008-apres-tours-10.jpg", alt: "Banquette arriere Peugeot 5008 apres detailing - sieges nettoyes et plastiques renoves - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/13dec18b0_nettoyage-plastique-tache-5008-apres-tours-11.jpg", alt: "Moquette arriere Peugeot 5008 avant nettoyage - tapis tres sale avec debris incrustees - detailing interieur Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/195185f98_nettoyage-plastique-tache-5008-apres-tours-12.jpg", alt: "Moquette arriere Peugeot 5008 apres nettoyage professionnel - tapis propre et plastiques traites - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/23ac03c69_nettoyage-plastique-tache-5008-apres-tours-13.jpg", alt: "Coffre Peugeot 5008 avant detailing - 3eme rangee et moquette coffre sales - nettoyage SUV familial Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/fe112ac3c_nettoyage-plastique-tache-5008-apres-tours-14.jpg", alt: "Coffre Peugeot 5008 apres nettoyage complet - moquette coffre propre et 3eme rangee nettoyee - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/52a87cac2_nettoyage-plastique-tache-5008-apres-tours-15.jpg", alt: "Hayon Peugeot 5008 avant nettoyage - plastiques hayon et joint tres sales - detailing Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/beba76840_nettoyage-plastique-tache-5008-apres-tours-16.jpg", alt: "Hayon Peugeot 5008 apres degraissage et soin protecteur - plastiques renoves aspect neuf - King Kong Wash Tours" },
    ],
  },
  {
    id: 17,
    category: ["interior", "before-after"],
    title: "Renovation des Plastiques et Nettoyage Interieur - Peugeot 3008 Sport",
    description: "Degraissage tableau de bord & console centrale · Nettoyage grilles d aeration & interstices piano · Soin protecteur anti-UV plastiques interieurs · Poce-sur-Cisse",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/2d04a3816_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-1.jpg", alt: "Detailing habitacle Peugeot 3008 Sport avant intervention - tapis conducteur encrase et pedales sales - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d82737096_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-2.jpg", alt: "Detailing habitacle Peugeot 3008 Sport apres nettoyage - tapis caoutchouc conducteur propre et pedales aluminium brillantes - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ab2f875c2_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-3.jpg", alt: "Contre-porte conducteur Peugeot 3008 avant nettoyage - plastiques et commandes de vitres encrases - detailing interieur Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/4d84902b5_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-4.jpg", alt: "Contre-porte conducteur Peugeot 3008 apres detailing - plastiques degraisse et soin anti-UV applique - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b04f1aeba_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-5.jpg", alt: "Volant Peugeot 3008 Sport GT avant nettoyage - cuir surpiqures et commandes encrases - detailing habitacle Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ce048d52f_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-6.jpg", alt: "Volant Peugeot 3008 Sport protege en cours de detailing - nettoyage minutieux plastiques piano et tableau de bord - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b8c0ac46b_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-7.jpg", alt: "Console centrale Peugeot 3008 avant nettoyage - boutons piano et selecteur de vitesse tres encrases - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/46331f099_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-8.jpg", alt: "Console centrale Peugeot 3008 apres degraissage professionnel - interstices piano nettoyes et soin protecteur anti-UV - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ef55913c9_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-9.jpg", alt: "Siege avant Peugeot 3008 Sport avant nettoyage - dossier conducteur sale avec traces - detailing Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/266b249ef_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-10.jpg", alt: "Siege avant Peugeot 3008 Sport apres nettoyage - dossier cuir nettoye et plastiques traites anti-UV - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/7104ffa32_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-11.jpg", alt: "Habitacle arriere Peugeot 3008 avant detailing - banquette et plancher encrases - nettoyage interieur Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/513d88ab2_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-12.jpg", alt: "Habitacle arriere Peugeot 3008 Sport apres nettoyage complet - banquette et plastiques renoves aspect neuf - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/eb52c1fcd_detailing-habitacle-peugeot-3008-sport-poce-sur-cisse-13.jpg", alt: "Coffre Peugeot 3008 Sport apres detailing interieur complet - moquette coffre nettoyee et plastiques traites - King Kong Wash Poce-sur-Cisse" },
    ],
  },
  {
    id: 16,
    category: ["interior", "before-after"],
    title: "Detailing Interieur & Shampouinage Extreme des Textiles - Dacia",
    description: "Shampouinage extreme injection/extraction · Elimination taches tenaces sieges, contre-portes & moquettes · Assainissement complet habitacle · Poce-sur-Cisse",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/6f0986df2_nettoyage-interieur-dacia-avant-poce-sur-cisse-1.jpg", alt: "Nettoyage interieur Dacia avant intervention - habitacle encrase et moquette tres sale - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/c43b2d4d0_nettoyage-interieur-dacia-avant-poce-sur-cisse-2.jpg", alt: "Apres nettoyage interieur Dacia - habitacle assaini et siege conducteur shampouine - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/1266745e3_nettoyage-interieur-dacia-avant-poce-sur-cisse-3.jpg", alt: "Siege conducteur Dacia avant shampouinage - taches tenaces incrustees dans le textile - detachage Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/e4da16d55_nettoyage-interieur-dacia-avant-poce-sur-cisse-4.jpg", alt: "Siege conducteur Dacia apres shampouinage extreme injection/extraction - textile impeccable - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/1c4f38f52_nettoyage-interieur-dacia-avant-poce-sur-cisse-5.jpg", alt: "Banquette arriere Dacia avant nettoyage - sieges et moquette tres encrases - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/06121886d_nettoyage-interieur-dacia-avant-poce-sur-cisse-6.jpg", alt: "Banquette arriere Dacia apres shampouinage professionnel - textiles et contre-portes nettoyes - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ec972faae_nettoyage-interieur-dacia-avant-poce-sur-cisse-7.jpg", alt: "Moquette plancher Dacia avant nettoyage extreme - taches et debris incrustees - King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/0232c8688_nettoyage-interieur-dacia-avant-poce-sur-cisse-8.jpg", alt: "Moquette plancher Dacia apres nettoyage - resultat shampouinage injection/extraction King Kong Wash Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3d055fdcb_nettoyage-interieur-dacia-avant-poce-sur-cisse-9.jpg", alt: "Coffre Dacia avant nettoyage - moquette coffre tres sale et tachee - detailing interieur Poce-sur-Cisse" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/fecf690cc_nettoyage-interieur-dacia-avant-poce-sur-cisse-10.jpg", alt: "Coffre Dacia apres shampouinage complet - moquette propre et assainissement habitacle - King Kong Wash Poce-sur-Cisse" },
    ],
  },
  {
    id: 15,
    category: ["interior", "before-after"],
    title: "Detailing Interieur Prestige - Mercedes-Benz",
    description: "Soin cuir Nappa & inserts carbone · Nettoyage Piano Black et ecrans · Shampouinage moquettes premium · Protection selleries luxe · Amboise - Tours",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/a328f0244_nettoyage-interieur-mercedes-amboise-tours-1.jpg", alt: "Detailing interieur Mercedes-Benz en cours - siege cuir Nappa et moquette traites - King Kong Wash Amboise Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/7ad3b6184_nettoyage-interieur-mercedes-amboise-tours-2.jpg", alt: "Tableau de bord Mercedes nettoye - inserts carbone et ecran depoussieres - detailing interieur prestige Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/69d1a8440_nettoyage-interieur-mercedes-amboise-tours-3.jpg", alt: "Insert carbone et aeration Mercedes apres nettoyage minutieux - detailing prestige King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3e7bbe605_nettoyage-interieur-mercedes-amboise-tours-4.jpg", alt: "Volant Mercedes protege et poste de conduite prepare pour nettoyage prestige - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/4600f71a8_nettoyage-interieur-mercedes-amboise-tours-5.jpg", alt: "Console centrale Mercedes-Benz apres detailing interieur - plastiques Piano Black et commandes nettoyes - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/17ccd07e1_nettoyage-interieur-mercedes-amboise-tours-6.jpg", alt: "Siege arriere cuir Nappa Mercedes-Benz apres nettoyage et protection - moquette epaisse shampouinee - King Kong Wash Amboise" },
    ],
  },
  {
    id: 13,
    category: ["interior", "before-after"],
    title: "Detailing Premium - Peugeot 308 GT Line Break",
    description: "Sellerie surpiqures GT Line · Degraissage plastiques interieurs · Shampouinage moquettes & textiles · Finition habitacle soignee · Tours",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f7ab97457_detailing-interieur-break-308-tours-1.jpg", alt: "Detailing interieur Peugeot 308 Break GT Line avant nettoyage - tapis conducteur encrase - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/f44097f7b_detailing-interieur-break-308-tours-2.jpg", alt: "Apres detailing interieur Peugeot 308 Break GT Line - siege conducteur surpiqures rouges et moquette propre - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/11c6b8324_detailing-interieur-break-308-tours-3.jpg", alt: "Console centrale Peugeot 308 GT Line avant nettoyage - boite automatique et plastiques encrases - detailing Tours" },
      { src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a3229f44c124984f7a22fa/8733577bc_detailing-interieur-break-308-tours-4.jpg", alt: "Console centrale Peugeot 308 GT Line apres nettoyage - plastiques brillants et selecteur propre - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b88c114ae_detailing-interieur-break-308-tours-5.jpg", alt: "Plancher passager Peugeot 308 Break GT Line avant detailing - moquette sale et seuil de porte encrase - Tours" },
      { src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a3229f44c124984f7a22fa/05ec0fc73_detailing-interieur-break-308-tours-6.jpg", alt: "Apres detailing interieur 308 Break GT Line - tableau de bord et moquette passager nettoyes - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/436e80c12_detailing-interieur-break-308-tours-7.jpg", alt: "Dossier siege arriere Peugeot 308 Break avant nettoyage - taches et salissures detachage professionnel Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3e23917a9_detailing-interieur-break-308-tours-8.jpg", alt: "Siege arriere Peugeot 308 GT Line apres nettoyage - sellerie propre et seuil de porte traite - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/04e5dc2bc_detailing-interieur-break-308-tours-9.jpg", alt: "Banquette arriere Peugeot 308 Break avant detailing - sellerie GT Line encrasee et moquette sale - Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/3aee7f161_detailing-interieur-break-308-tours-10.jpg", alt: "Banquette arriere Peugeot 308 GT Line apres nettoyage professionnel - sellerie surpiqures rouges impeccable - King Kong Wash Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/d4912493e_detailing-interieur-break-308-tours-11.jpg", alt: "Siege arriere Peugeot 308 Break GT Line avant shampouinage - taches sur alcantara et textile - detailing Tours" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/cf807af4a_detailing-interieur-break-308-tours-12.jpg", alt: "Banquette arriere Peugeot 308 GT Line apres shampouinage - textile et surpiqures rouges parfaitement nettoyes - King Kong Wash Tours" },
    ],
  },
  {
    id: 12,
    category: ["interior", "before-after"],
    title: "Nettoyage Extreme - Elimination Poils de Chien - Renault Scenic",
    description: "Traitement extreme poils d animaux · Brossage moquettes & textiles · Aspiration habitacle & coffre · Assainissement interieur",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/9fddcbe57_apres-nettoyage-interieur-scenic-poils-chien-amboise-1.png", alt: "Apres nettoyage interieur Renault Scenic - elimination poils de chien habitacle - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ec25e95cd_apres-nettoyage-interieur-scenic-poils-chien-amboise-2.jpg", alt: "Apres nettoyage interieur Renault Scenic - siege conducteur et moquette sans poils de chien - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/0bd20c5c2_apres-nettoyage-interieur-scenic-poils-chien-amboise-3.jpg", alt: "Apres elimination poils de chien banquette arriere Renault Scenic - shampouinage textile professionnel Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/1e6bdff43_apres-nettoyage-interieur-scenic-poils-chien-amboise-4.jpg", alt: "Banquette arriere Renault Scenic apres nettoyage extreme poils animaux - detailing interieur King Kong Wash" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/b2e4d5c46_apres-nettoyage-interieur-scenic-poils-chien-amboise-5.jpg", alt: "Coffre Renault Scenic avant nettoyage - invasion poils de chien sur moquette - King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/bc1425b92_apres-nettoyage-interieur-scenic-poils-chien-amboise-6.jpg", alt: "Coffre Renault Scenic apres aspiration et brossage moquette - elimination totale poils chien Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/2e55f961b_apres-nettoyage-interieur-scenic-poils-chien-amboise-7.jpg", alt: "Tapis moquette Renault Scenic avant nettoyage - poils de chien incrustees - traitement extreme King Kong Wash" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/596a7509a_apres-nettoyage-interieur-scenic-poils-chien-amboise-8.jpg", alt: "Tapis moquette Renault Scenic apres nettoyage extreme - resultat aspiration profonde King Kong Wash Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/054a53d88_apres-nettoyage-interieur-scenic-poils-chien-amboise-9.png", alt: "Console centrale Renault Scenic avant nettoyage - poils de chien incrustees dans les interstices Amboise" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/6d3c363fb_apres-nettoyage-interieur-scenic-poils-chien-amboise-10.png", alt: "Console centrale Renault Scenic apres nettoyage complet - assainissement interieur King Kong Wash Amboise" },
    ],
  },
  {
    id: 10,
    category: "before-after",
    title: "Renovation des Plastiques Exterieurs",
    description: "Plastiques ternis restaures - Avant/Apres Citroen Berlingo Amboise",
    photos: [
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/9eebf09a0_renovation-plastique-exterieur-terne-amboise-1.png", alt: "Renovation plastique exterieur terne avant traitement - Citroen Berlingo Amboise - King Kong Wash" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/249388846_renovation-plastique-exterieur-terne-amboise-2.png", alt: "Renovation plastique exterieur apres traitement - resultat detailing Amboise - King Kong Wash" },
      { src: "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/fdd759fba_renovation-plastique-exterieur-terne-amboise-3.png", alt: "Detail renovation pare-chocs plastique terne Citroen Berlingo - nettoyage automobile Amboise" },
    ],
  },
];

const categories = [
  { id: "all", name: "Tout" },
  { id: "interior", name: "Interieur" },
  { id: "exterior", name: "Exterieur" },
  { id: "before-after", name: "Avant/Apres" },
];

export default function Realisations() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  const filteredGallery = activeCategory === "all"
    ? gallery
    : gallery.filter(item =>
        Array.isArray(item.category)
          ? item.category.includes(activeCategory)
          : item.category === activeCategory
      );

  const openLightbox = (item) => setLightbox({ item, photoIndex: 0 });
  const closeLightbox = () => setLightbox(null);

  const prevPhoto = (e) => {
    e.stopPropagation();
    setLightbox(lb => ({ ...lb, photoIndex: (lb.photoIndex - 1 + lb.item.photos.length) % lb.item.photos.length }));
  };

  const nextPhoto = (e) => {
    e.stopPropagation();
    setLightbox(lb => ({ ...lb, photoIndex: (lb.photoIndex + 1) % lb.item.photos.length }));
  };

  return (
    <div className="pt-20">
      <section className="py-24 bg-[#0B132B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[#1B9CBE] text-sm font-semibold tracking-widest uppercase mb-4">
            Portfolio
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Nos <span className="text-[#C5A065]">Realisations</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg text-white/70 max-w-2xl mx-auto">
            Decouvrez les resultats de notre expertise en detailing automobile. Shampouinage, vapeur, renovation cuir et plastiques...
          </motion.p>
        </div>
      </section>

      <h2 className="sr-only">Resultat detailing auto - Avant apres nettoyage carrosserie et interieur</h2>

      <section className="py-12 bg-[#1A365D] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#C5A065]/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-[#C5A065]" />
              </div>
              <div>
                <p className="text-white font-semibold">Nettoyage vapeur & ozone</p>
                <p className="text-white/50 text-sm">Desinfection complete de l habitacle</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#1B9CBE]/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#1B9CBE]" />
              </div>
              <div>
                <p className="text-white font-semibold">Renovation cuir & plastiques</p>
                <p className="text-white/50 text-sm">Resultats professionnels garantis</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 bg-white sticky top-20 z-30 border-b border-[#0B132B]/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? "bg-[#0B132B] text-white"
                    : "bg-[#0B132B]/8 text-[#0B132B]/70 hover:bg-[#0B132B]/15"
                }`}>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item, index) => (
                <motion.div key={item.id} layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer bg-gray-200"
                  onClick={() => openLightbox(item)}
                >
                  <img
                    src={typeof item.photos[0] === "string" ? item.photos[0] : item.photos[0].src}
                    alt={typeof item.photos[0] === "string" ? item.title : item.photos[0].alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  {item.photos.length > 1 && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-[#0B132B]/80 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
                      <Images className="w-3 h-3" />
                      {item.photos.length} photos
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-semibold text-base">{item.title}</h3>
                    <p className="text-white/70 text-sm mt-1">{item.description}</p>
                  </div>
                  {item.photos.length > 1 && (
                    <>
                      <button
                        onClick={(e) => { e.stopPropagation(); openLightbox(item); }}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0B132B]/70 hover:bg-[#C5A065] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10"
                      >
                        <ChevronLeft className="w-4 h-4 text-white" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); openLightbox(item); }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0B132B]/70 hover:bg-[#C5A065] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10"
                      >
                        <ChevronRight className="w-4 h-4 text-white" />
                      </button>
                    </>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B132B]/97 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button onClick={closeLightbox}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10">
              <X className="w-5 h-5 text-white" />
            </button>
            <button onClick={prevPhoto}
              className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-white/10 hover:bg-[#C5A065]/70 flex items-center justify-center transition-colors z-10">
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button onClick={nextPhoto}
              className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-[#C5A065]/70 flex items-center justify-center transition-colors z-10">
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
            <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={lightbox.photoIndex}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.22 }}
                  src={typeof lightbox.item.photos[lightbox.photoIndex] === "string" ? lightbox.item.photos[lightbox.photoIndex] : lightbox.item.photos[lightbox.photoIndex].src}
                  alt={typeof lightbox.item.photos[lightbox.photoIndex] === "string" ? lightbox.item.title : lightbox.item.photos[lightbox.photoIndex].alt}
                  className="w-full max-h-[65vh] object-contain rounded-2xl"
                />
              </AnimatePresence>
              <div className="mt-5 text-center">
                <h3 className="text-white text-xl font-semibold">{lightbox.item.title}</h3>
                <p className="text-white/55 text-sm mt-1">{lightbox.item.description}</p>
              </div>
              {lightbox.item.photos.length > 1 && (
                <div className="flex gap-2 mt-5 flex-wrap justify-center max-w-sm">
                  {lightbox.item.photos.map((_, i) => (
                    <button key={i}
                      onClick={(e) => { e.stopPropagation(); setLightbox(lb => ({ ...lb, photoIndex: i })); }}
                      className={`w-2 h-2 rounded-full transition-all ${
                        i === lightbox.photoIndex ? "bg-[#C5A065] w-5" : "bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              )}
              <p className="text-white/30 text-xs mt-3">
                {lightbox.photoIndex + 1} / {lightbox.item.photos.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}