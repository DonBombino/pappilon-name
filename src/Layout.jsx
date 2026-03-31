import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, Phone, ChevronDown, Instagram, Facebook } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_HEADER = "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/ef652d3f4_logo-kingkongwash-nettoyage-automobile-amboise-1.png";
const LOGO_FOOTER = "https://media.base44.com/images/public/69a3229f44c124984f7a22fa/e0be15369_logo-kingkongwash-nettoyage-automobile-amboise-3.png";

const navConfig = [
  { name: "L'Atelier", page: "Home" },
  {
    name: "Notre Savoir-Faire",
    page: "Prestations",
    children: [
      { name: "Lavage Intérieur & Extérieur", page: "Prestations", anchor: "lavage" },
      { name: "Rénovation des Cuirs", page: "Prestations", anchor: "cuirs" },
      { name: "Soin des Plastiques", page: "Prestations", anchor: "plastiques" },
      { name: "Désinfection Ozone", page: "Prestations", anchor: "ozone" },
      { name: "Pack Spécial Revente", page: "Prestations", anchor: "revente" },
      { name: "Formules Abonnement", page: "Prestations", anchor: "abonnement" },
    ],
  },
  {
    name: "Formules & Tarifs",
    page: "Tarifs",
    children: [
      { name: "Citadines & Compactes", page: "Tarifs", anchor: "citadines" },
      { name: "Berlines & Petits SUV", page: "Tarifs", anchor: "berlines" },
      { name: "Grands SUV & Familiales", page: "Tarifs", anchor: "grands-suv" },
      { name: "Utilitaires & Fourgons", page: "Tarifs", anchor: "utilitaires" },
      { name: "Engins Spéciaux & Deux-roues", page: "Tarifs", anchor: "speciaux" },
      { name: "Traitements & Options", page: "Tarifs", anchor: "options" },
      { name: "Pack Spécial Revente", page: "Tarifs", anchor: "pack-revente" },
      { name: "Formules Abonnement", page: "Tarifs", anchor: "abonnement" },
    ],
  },
  { name: "Espace Pro & Flottes", page: "Professionnels" },
  {
    name: "Le Showroom",
    page: "Realisations",
    children: [
      { name: "Galerie Intérieur", page: "Realisations" },
      { name: "Galerie Extérieur", page: "Realisations" },
      { name: "Avant-Après", page: "Realisations" },
    ],
  },
  {
    name: "Notre Histoire",
    page: "APropos",
    children: [
      { name: "À Propos", page: "APropos", anchor: "apropos" },
      { name: "Zone d'intervention & FAQ", page: "APropos", anchor: "faq" },
    ],
  },
];

function DropdownMenu({ items, isOpen }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.15 }}
          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white border border-[#0B132B]/10 rounded-xl shadow-xl overflow-hidden z-50"
        >
          {items.map((item) => (
            <Link
              key={item.name}
              to={item.anchor ? `${createPageUrl(item.page)}#${item.anchor}` : createPageUrl(item.page)}
              className="block px-4 py-2.5 text-sm text-[#333333] hover:bg-[#0B132B] hover:text-white transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const timeoutRef = useRef(null);

  const handleMouseEnter = (name) => {
    clearTimeout(timeoutRef.current);
    setOpenDropdown(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  return (
    <div className="min-h-screen bg-white text-[#333333]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        * { font-family: 'Inter', sans-serif; }
        .btn-gold { background:#C5A065;color:#ffffff;font-weight:600;border-radius:9999px;transition:background 0.2s,transform 0.2s; }
        .btn-gold:hover { background:#b8935a;transform:translateY(-1px); }
        .text-gold { color:#C5A065; }
        .btn-blue { background:#127ba3;color:#ffffff;font-weight:600;border-radius:9999px;transition:background 0.2s; }
        .btn-blue:hover { background:#0f6a8f; }
      `}</style>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#e0e0e0] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center flex-shrink-0">
              <img src={LOGO_HEADER} alt="Logo King Kong Wash - Nettoyage et esthétique automobile Amboise"
                className="h-14 w-auto object-contain" />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-1">
              {navConfig.map((link) => (
                <div key={link.page + link.name} className="relative"
                  onMouseEnter={() => link.children && handleMouseEnter(link.name)}
                  onMouseLeave={handleMouseLeave}>
                  <Link
                    to={createPageUrl(link.page)}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:text-[#127ba3] hover:bg-[#0B132B]/4 ${
                      currentPageName === link.page ? "text-[#C5A065]" : "text-[#333333]"
                    }`}
                  >
                    {link.name}
                    {link.children && (
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === link.name ? "rotate-180" : ""}`} />
                    )}
                  </Link>
                  {link.children && (
                    <DropdownMenu items={link.children} isOpen={openDropdown === link.name} />
                  )}
                </div>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden xl:flex items-center gap-3 flex-shrink-0">
              <a href="tel:+33619266649" className="flex items-center gap-2 text-[#333333] hover:text-[#127ba3] transition-colors text-sm">
                <Phone className="w-4 h-4 text-[#1B9CBE]" />
                06 19 26 66 49
              </a>
              <Link to={createPageUrl("Contact")} className="btn-gold px-5 py-2 text-sm">
                Devis Gratuit
              </Link>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="xl:hidden p-2 text-[#333333]">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }} className="xl:hidden bg-white border-t border-[#e8e8e8] overflow-hidden">
              <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
                {navConfig.map((link) => (
                  <div key={link.name}>
                    <div className="flex items-center justify-between">
                      <Link to={createPageUrl(link.page)}
                        onClick={() => { if (!link.children) setMobileMenuOpen(false); }}
                        className={`flex-1 text-base font-medium py-2 transition-colors ${
                          currentPageName === link.page ? "text-[#C5A065]" : "text-[#333333]"
                        }`}>
                        {link.name}
                      </Link>
                      {link.children && (
                        <button onClick={() => setMobileExpanded(mobileExpanded === link.name ? null : link.name)}
                          className="p-2 text-[#333333]/50">
                          <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === link.name ? "rotate-180" : ""}`} />
                        </button>
                      )}
                    </div>
                    {link.children && mobileExpanded === link.name && (
                      <div className="ml-4 mt-1 space-y-1 border-l-2 border-[#C5A065]/30 pl-3">
                        {link.children.map((child) => (
                          <Link key={child.name}
                            to={child.anchor ? `${createPageUrl(child.page)}#${child.anchor}` : createPageUrl(child.page)}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block text-sm py-1.5 text-[#333333]/65 hover:text-[#127ba3] transition-colors">
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-3 border-t border-[#e8e8e8]">
                  <a href="tel:+33619266649" className="flex items-center gap-2 text-[#127ba3] py-2 font-medium">
                    <Phone className="w-4 h-4" /> 06 19 26 66 49
                  </a>
                  <Link to={createPageUrl("Contact")} onClick={() => setMobileMenuOpen(false)}
                    className="btn-gold inline-block mt-2 px-5 py-2 text-sm">
                    Devis Gratuit
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-[#0B132B] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <img src={LOGO_FOOTER} alt="King Kong Wash - Nettoyage automobile mobile Amboise Pocé-sur-Cisse"
                className="h-20 w-auto mb-4 object-contain" />
              <p className="text-white/50 text-sm leading-relaxed mb-5">
                Service de detailing et nettoyage automobile 100% mobile. Basé à Pocé-sur-Cisse, nous venons chez vous dans tout le 37 & 41.
              </p>
              {/* Réseaux sociaux */}
              <div className="flex items-center gap-3">
                <a href="https://www.instagram.com/King_kong.wash" target="_blank" rel="noopener noreferrer"
                  aria-label="Instagram King Kong Wash"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C5A065] flex items-center justify-center transition-colors">
                  <Instagram className="w-4 h-4 text-white" />
                </a>
                <a href="https://www.facebook.com/King_kong.wash" target="_blank" rel="noopener noreferrer"
                  aria-label="Facebook King Kong Wash"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C5A065] flex items-center justify-center transition-colors">
                  <Facebook className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-[#C5A065] font-semibold text-xs uppercase tracking-widest mb-5">Navigation</h4>
              <ul className="space-y-2.5">
                {[
                  { name: "L'Atelier", page: "Home" },
                  { name: "Notre Savoir-Faire", page: "Prestations" },
                  { name: "Formules & Tarifs", page: "Tarifs" },
                  { name: "Espace Pro & Flottes", page: "Professionnels" },
                  { name: "Le Showroom", page: "Realisations" },
                  { name: "Notre Histoire", page: "APropos" },
                  { name: "Contact", page: "Contact" },
                ].map((link) => (
                  <li key={link.page}>
                    <Link to={createPageUrl(link.page)} className="text-white/50 hover:text-white transition-colors text-sm">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[#C5A065] font-semibold text-xs uppercase tracking-widest mb-5">Zone d'intervention</h4>
              <ul className="space-y-1.5 text-white/50 text-sm">
                <li>Pocé-sur-Cisse (37)</li>
                <li>Amboise (37)</li>
                <li>Tours (37)</li>
                <li>Blois (41)</li>
                <li>Vendôme (41)</li>
                <li>Et tout le secteur 37/41</li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#C5A065] font-semibold text-xs uppercase tracking-widest mb-5">Contact</h4>
              <ul className="space-y-2.5 text-white/50 text-sm">
                <li>
                  <a href="tel:+33619266649" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Phone className="w-3.5 h-3.5 text-[#C5A065]" /> 06 19 26 66 49
                  </a>
                </li>
                <li><a href="mailto:kingkong.wash.pro@gmail.com" className="hover:text-white transition-colors">kingkong.wash.pro@gmail.com</a></li>
                <li className="text-[#C5A065] font-medium">Lun – Dim : 8h00 – 20h00</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/30 text-xs">© 2025 King Kong Wash. Tous droits réservés.</p>
            <p className="text-white/30 text-xs">Detailing automobile mobile — Pocé-sur-Cisse · Amboise · Dép. 37 & 41</p>
          </div>
        </div>
      </footer>
    </div>
  );
}