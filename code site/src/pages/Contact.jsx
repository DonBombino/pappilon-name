import React, { useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Car, User, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", vehicle: "",
    service_type: "particulier", city: "", need: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const cities = [
    "Amboise", "Tours", "Blois", "Montlouis-sur-Loire", "Vouvray",
    "Saint-Avertin", "Joué-lès-Tours", "Chambray-lès-Tours",
    "Vendôme", "Onzain", "Chaumont-sur-Loire", "Montrichard",
    "Autre ville (précisez dans le message)"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      toast.error("Veuillez remplir au moins votre nom et téléphone");
      return;
    }
    setIsSubmitting(true);
    await base44.entities.ContactRequest.create(formData);
    setIsSubmitted(true);
    toast.success("Demande envoyée ! Nous vous recontactons rapidement.");
    setIsSubmitting(false);
  };

  const contactInfo = [
    { icon: Phone, title: "Téléphone", value: "06 19 26 66 49", link: "tel:+33619266649" },
    { icon: Mail, title: "Email", value: "kingkong.wash.pro@gmail.com", link: "mailto:kingkong.wash.pro@gmail.com" },
    { icon: Clock, title: "Horaires", value: "Lun–Sam : 8h – 19h", link: null }
  ];

  const labelClass = "text-xs text-[#0B132B]/55 font-medium flex items-center gap-1.5 mb-1.5";
  const inputClass = "border-[#0B132B]/20 bg-white text-[#0B132B] placeholder:text-[#0B132B]/30 focus:border-[#C5A065] focus:ring-0 rounded-lg text-sm";

  return (
    <div className="pt-20">

      {/* Hero */}
      <section className="py-20 bg-[#0B132B] border-b border-white/10 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-[#1B9CBE] text-xs font-semibold tracking-widest uppercase">Contact</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-3 leading-tight">
            Demandez votre devis gratuit
          </motion.h1>
          <div className="w-12 h-0.5 bg-[#C5A065] mx-auto mb-5" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-white/55 text-sm max-w-xl mx-auto">
            Contactez King Kong Wash pour un lavage auto mobile à Amboise, Tours, Blois 
            et dans tout le Loir-et-Cher et l'Indre-et-Loire.
          </motion.p>
        </div>
      </section>

      <h2 className="sr-only">Contact station lavage mobile - Lavage auto Amboise Tours Loir-et-Cher Indre-et-Loire</h2>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-base font-bold text-[#0B132B] mb-6 uppercase tracking-widest text-xs border-b border-[#0B132B]/10 pb-3">Nous contacter</h2>
                <div className="space-y-5">
                  {contactInfo.map((info, index) => (
                    <motion.div key={index} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }} transition={{ delay: index * 0.08 }}
                      className="flex items-center gap-4">
                      <div className="w-10 h-10 flex items-center justify-center bg-[#0B132B]/5 border border-[#0B132B]/10 rounded-xl">
                        <info.icon className="w-4 h-4 text-[#1B9CBE]" />
                      </div>
                      <div>
                        <p className="text-[#0B132B]/40 text-xs">{info.title}</p>
                        {info.link ? (
                          <a href={info.link} className="text-[#0B132B] font-semibold text-sm hover:text-[#C5A065] transition-colors">{info.value}</a>
                        ) : (
                          <p className="text-[#0B132B] font-semibold text-sm">{info.value}</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Zone */}
              <div className="p-6 border border-[#0B132B]/15 bg-[#0B132B] rounded-xl">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-4 h-4 text-[#1B9CBE]" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest">Zone d'intervention</h3>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-[#C5A065] font-semibold text-xs mb-2">Indre-et-Loire (37)</p>
                    <ul className="space-y-1 text-white/55 text-xs">
                      <li>Amboise</li><li>Tours</li><li>Montlouis-sur-Loire</li>
                      <li>Saint-Avertin</li><li>Joué-lès-Tours</li><li>Vouvray</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-[#C5A065] font-semibold text-xs mb-2">Loir-et-Cher (41)</p>
                    <ul className="space-y-1 text-white/55 text-xs">
                      <li>Blois</li><li>Vendôme</li><li>Onzain</li>
                      <li>Montrichard</li><li>Chaumont-sur-Loire</li><li>Romorantin</li>
                    </ul>
                  </div>
                </div>
                <p className="text-white/25 text-xs mt-4 border-t border-white/10 pt-3">
                  Autres villes sur demande — nous consulter
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="border border-[#0B132B]/15 bg-[#0B132B] p-8 sm:p-10 rounded-2xl">
                {isSubmitted ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 mx-auto bg-green-50 border border-green-200 flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">Demande envoyée !</h3>
                    <p className="text-white/55 text-sm mb-6">
                      Merci pour votre confiance. Nous vous recontactons dans les plus brefs délais pour vous proposer un devis personnalisé.
                    </p>
                    <Button
                      onClick={() => { setIsSubmitted(false); setFormData({ name: "", phone: "", email: "", vehicle: "", service_type: "particulier", city: "", need: "" }); }}
                      className="bg-[#C5A065] hover:bg-[#b8935a] text-white rounded-none px-6"
                    >
                      Nouvelle demande
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 mb-6">Formulaire de devis</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}><User className="w-3.5 h-3.5" /> Nom complet *</label>
                        <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="Votre nom" className={inputClass} required />
                      </div>
                      <div>
                        <label className={labelClass}><Phone className="w-3.5 h-3.5" /> Téléphone *</label>
                        <Input value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="06 00 00 00 00" className={inputClass} required />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}><Mail className="w-3.5 h-3.5" /> Email</label>
                        <Input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="votre@email.com" className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}><Car className="w-3.5 h-3.5" /> Véhicule</label>
                        <Input value={formData.vehicle} onChange={(e) => setFormData({...formData, vehicle: e.target.value})}
                          placeholder="Ex: Peugeot 308, BMW X3..." className={inputClass} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>Vous êtes</label>
                        <Select value={formData.service_type} onValueChange={(value) => setFormData({...formData, service_type: value})}>
                          <SelectTrigger className={inputClass}><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="particulier">Un particulier</SelectItem>
                            <SelectItem value="professionnel">Un professionnel</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className={labelClass}><MapPin className="w-3.5 h-3.5" /> Ville d'intervention</label>
                        <Select value={formData.city} onValueChange={(value) => setFormData({...formData, city: value})}>
                          <SelectTrigger className={inputClass}><SelectValue placeholder="Sélectionnez une ville" /></SelectTrigger>
                          <SelectContent>
                            {cities.map((city) => <SelectItem key={city} value={city}>{city}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}><MessageSquare className="w-3.5 h-3.5" /> Décrivez votre besoin</label>
                      <Textarea value={formData.need} onChange={(e) => setFormData({...formData, need: e.target.value})}
                        placeholder="Type de nettoyage souhaité, état du véhicule, date souhaitée..." rows={4}
                        className={`${inputClass} resize-none`} />
                    </div>

                    <Button type="submit" disabled={isSubmitting}
                      className="w-full bg-[#C5A065] hover:bg-[#b8935a] text-white font-semibold py-5 text-sm rounded-none transition-colors">
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Envoi en cours...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2"><Send className="w-4 h-4" /> Envoyer ma demande de devis</span>
                      )}
                    </Button>

                    <p className="text-white/25 text-xs text-center">
                      En soumettant ce formulaire, vous acceptez d'être recontacté par King Kong Wash pour votre demande de devis.
                    </p>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}