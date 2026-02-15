'use client';

import { motion, useInView, Variants } from 'framer-motion';
import { useRef,useState } from 'react';

interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  gradient: string;
  popular?: boolean;
  support: string;
  pricing?: string;
}

interface SupportFeature {
  icon: string;
  title: string;
  description: string;
}

const SERVICES: Service[] = [
  {
    id: 'starter',
    icon: '📚',
    title: 'Plan Découverte',
    description: 'Parfait pour débuter la transformation digitale de votre établissement',
    features: [
      'Jusqu\'à 200 élèves',
      'Gestion des inscriptions',
      'Suivi des présences digitalisé',
      'Génération de bulletins',
      'Portail parents basique',
      'Formation vidéo en ligne',
      'Support par email (48h)',
      'Mises à jour incluses'
    ],
    support: 'Email (48h)',
    gradient: 'from-blue-500 to-cyan-500',
    pricing: 'Sur devis'
  },
  {
    id: 'professional',
    icon: '🚀',
    title: 'Plan Performance',
    description: 'La solution complète pour optimiser la gestion de votre école',
    features: [
      'Jusqu\'à 1000 élèves',
      'Paiements en ligne (D-Money, Visa)',
      'Portail parents & élèves avancé',
      'Rapports financiers automatisés',
      'Emplois du temps intelligents',
      'SMS & notifications automatiques',
      'Support prioritaire (24h)',
      'Formation sur site (2 jours)',
      'API & intégrations',
      'Sauvegarde quotidienne automatique'
    ],
    support: 'Téléphone + Email (24h)',
    gradient: 'from-purple-500 to-pink-500',
    popular: true,
    pricing: 'Sur devis'
  },
  {
    id: 'enterprise',
    icon: '🏫',
    title: 'Plan Établissement',
    description: 'Solution premium pour institutions à fort volume avec besoins avancés',
    features: [
      'Élèves illimités',
      'Multi-campus & succursales',
      'Tableau de bord analytique BI',
      'Communication multicanale intégrée',
      'Modules personnalisables',
      'API complète & webhooks',
      'Support 24/7 dédié',
      'Manager de compte personnel',
      'Formation complète équipe (5 jours)',
      'Personnalisation UI/UX',
      'SLA garanti 99.9%',
      'Backup temps réel'
    ],
    support: '24/7 - Manager dédié',
    gradient: 'from-green-500 to-emerald-500',
    pricing: 'Sur devis'
  },
  {
    id: 'custom',
    icon: '⚙️',
    title: 'Solution Sur Mesure',
    description: 'Développement 100% personnalisé selon votre cahier des charges',
    features: [
      'Audit complet de vos besoins',
      'Conception architecture dédiée',
      'Développement modules spécifiques',
      'Intégration systèmes existants',
      'Migration données sécurisée',
      'Formation personnalisée complète',
      'Documentation technique détaillée',
      'Maintenance évolutive garantie',
      'Support technique premium',
      'Évolutions continues incluses'
    ],
    support: 'Support VIP dédié',
    gradient: 'from-orange-500 to-red-500',
    pricing: 'Sur devis personnalisé'
  }
];

const IMPLEMENTATION_SERVICES = [
  {
    id: 'setup',
    icon: '🛠️',
    title: 'Installation & Déploiement',
    description: 'Mise en place complète clé en main de votre système',
    features: [
      'Installation serveur cloud sécurisé',
      'Configuration personnalisée complète',
      'Migration données existantes',
      'Paramétrage année scolaire',
      'Tests fonctionnels approfondis',
      'Mise en production supervisée'
    ],
    duration: '2-4 semaines',
    pricing: 'Inclus dans formule'
  },
  {
    id: 'training',
    icon: '🎓',
    title: 'Formation & Certification',
    description: 'Formation complète de votre équipe pour une adoption réussie',
    features: [
      'Formation admin & direction',
      'Formation enseignants',
      'Formation personnel administratif',
      'Documentation détaillée FR/AR',
      'Vidéos tutoriels accessibles',
      'Certification utilisateurs',
      'Support post-formation 60 jours'
    ],
    duration: '3-5 jours',
    pricing: 'À partir de 500,000 DJF'
  },
  {
    id: 'maintenance',
    icon: '🔧',
    title: 'Maintenance & Support',
    description: 'Accompagnement continu et maintenance proactive garantis',
    features: [
      'Mises à jour automatiques',
      'Monitoring système 24/7',
      'Sauvegardes sécurisées quotidiennes',
      'Optimisation performances',
      'Hotline support technique',
      'Interventions correctives',
      'Rapports mensuels détaillés'
    ],
    duration: 'Contrat annuel',
    pricing: 'À partir de 800,000 DJF/an'
  }
];

const SUPPORT_FEATURES: SupportFeature[] = [
  {
    icon: '⚡',
    title: 'Support Ultra-Réactif',
    description: 'Équipe technique disponible pour résoudre vos problèmes rapidement'
  },
  {
    icon: '🎓',
    title: 'Formation Continue',
    description: 'Sessions régulières et webinaires pour maîtriser toutes les fonctionnalités'
  },
  {
    icon: '🔒',
    title: 'Sécurité Maximale',
    description: 'Cryptage AES-256, conformité RGPD et backups automatiques'
  },
  {
    icon: '📈',
    title: 'Évolution Permanente',
    description: 'Nouvelles fonctionnalités et améliorations déployées régulièrement'
  }
];

const WHY_CHOOSE_US = [
  {
    icon: '🎯',
    title: 'ROI Garanti 350%',
    description: 'Rentabilisez votre investissement dès la première année'
  },
  {
    icon: '🚀',
    title: 'Installation Express',
    description: 'Opérationnel en 2-4 semaines, clé en main'
  },
  {
    icon: '🌍',
    title: 'Made in Djibouti',
    description: 'Développé localement, support en français et arabe'
  },
  {
    icon: '💎',
    title: 'Qualité Premium',
    description: 'Technologies modernes, interface intuitive, performance optimale'
  }
];

const CONTACT_INFO = {
  website: 'www.scolapp.dj',
  email: 'contact@scolapp.dj',
  phone: '+253 77 04 94 95',
  whatsapp: '+253 77 04 94 95',
  address: 'Djibouti Ville, République de Djibouti'
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
};

export default function ServicesSection() {
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'plans' | 'services'>('plans');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white"
      id="services"
    >
      {/* Enhanced Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute right-0 rounded-full top-1/4 w-96 h-96 bg-blue-200/40 blur-3xl" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.4, 0.3]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          className="absolute left-0 rounded-full bottom-1/4 w-96 h-96 bg-purple-200/40 blur-3xl" 
        />
      </div>

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={isInView ? { scale: 1 } : { scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center px-6 py-3 mb-6 border-2 border-blue-200 rounded-full bg-gradient-to-r from-blue-100 to-purple-100"
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="mr-2 text-lg"
            >
              💼
            </motion.span>
            <span className="text-sm font-bold text-blue-700">
              Solutions & Services Premium
            </span>
          </motion.div>
          
          <h2 className="mb-6 text-4xl font-extrabold text-gray-900 md:text-5xl lg:text-6xl">
            Choisissez Votre
            <span className="block mt-2 text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text">
              Formule Idéale
            </span>
          </h2>
          
          <p className="max-w-3xl mx-auto mb-8 text-xl leading-relaxed text-gray-600">
            Des solutions flexibles adaptées à chaque type d'établissement, 
            du petit jardin d'enfants à l'université multicampus
          </p>

          {/* Enhanced Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 text-sm"
          >
            <a 
              href={`mailto:${CONTACT_INFO.email}`} 
              className="flex items-center gap-2 px-4 py-2 transition-all duration-300 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 group"
            >
              <span className="text-xl transition-transform group-hover:scale-110">📧</span>
              <span className="font-medium text-gray-700">{CONTACT_INFO.email}</span>
            </a>
            
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\s/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 transition-all duration-300 border border-gray-200 rounded-lg hover:border-green-400 hover:bg-green-50 group"
            >
              <span className="text-xl transition-transform group-hover:scale-110">💬</span>
              <span className="font-medium text-gray-700">{CONTACT_INFO.phone}</span>
            </a>
            
            <div className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg">
              <span className="text-xl">🌐</span>
              <span className="font-medium text-gray-700">{CONTACT_INFO.website}</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mb-16"
        >
          <div className="p-2 bg-white border-2 border-gray-200 shadow-xl rounded-2xl">
            <button
              onClick={() => setActiveTab('plans')}
              className={`px-10 py-4 rounded-xl font-bold transition-all duration-300 ${
                activeTab === 'plans'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              📋 Plans & Tarifs
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`px-10 py-4 rounded-xl font-bold transition-all duration-300 ${
                activeTab === 'services'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              🛠️ Services & Support
            </button>
          </div>
        </motion.div>

        {/* Plans Grid */}
        {activeTab === 'plans' && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 gap-8 mb-16 md:grid-cols-2 xl:grid-cols-4"
          >
            {SERVICES.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -15, scale: 1.03 }}
                onHoverStart={() => setHoveredService(service.id)}
                onHoverEnd={() => setHoveredService(null)}
                className="relative group"
              >
                <div className="relative h-full p-8 overflow-hidden transition-all duration-300 bg-white border-2 border-gray-200 shadow-xl rounded-3xl hover:shadow-2xl hover:border-blue-300">
                  
                  {/* Popular badge */}
                  {service.popular && (
                    <motion.div
                      initial={{ scale: 0, rotate: -15 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="absolute z-20 px-4 py-2 text-sm font-bold text-white shadow-2xl -top-3 -right-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl"
                    >
                      <span className="mr-1">⭐</span>
                      Plus Populaire
                    </motion.div>
                  )}

                  {/* Background gradient on hover */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />
                  
                  {/* Icon */}
                  <motion.div
                    animate={hoveredService === service.id ? { 
                      scale: 1.3, 
                      rotate: 10,
                      y: -5
                    } : { 
                      scale: 1, 
                      rotate: 0,
                      y: 0
                    }}
                    transition={{ duration: 0.3, type: "spring" }}
                    className="relative z-10 mb-6 text-6xl"
                  >
                    {service.icon}
                  </motion.div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="mb-3 text-2xl font-extrabold text-gray-900 transition-colors">
                      {service.title}
                    </h3>
                    <p className="mb-6 leading-relaxed text-gray-600">
                      {service.description}
                    </p>

                    {/* Pricing */}
                    <div className="p-4 mb-6 border-2 border-blue-100 rounded-xl bg-blue-50/50">
                      <div className="mb-1 text-xs font-semibold text-blue-600 uppercase">
                        Tarification
                      </div>
                      <div className="text-lg font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                        {service.pricing}
                      </div>
                    </div>

                    {/* Support Level */}
                    <div className="p-4 mb-6 border-2 border-gray-100 rounded-xl bg-gray-50">
                      <div className="mb-1 text-xs font-semibold text-gray-500 uppercase">
                        Support Inclus
                      </div>
                      <div className="text-sm font-bold text-gray-800">
                        {service.support}
                      </div>
                    </div>

                    {/* Features list */}
                    <div className="mb-8">
                      <div className="mb-3 text-xs font-bold text-gray-500 uppercase">
                        Fonctionnalités incluses
                      </div>
                      <ul className="space-y-3">
                        {service.features.map((feature, index) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={hoveredService === service.id ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-start space-x-3 text-sm"
                          >
                            <span className="flex-shrink-0 w-5 h-5 text-xs font-bold text-white rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mt-0.5">
                              ✓
                            </span>
                            <span className="font-medium text-gray-700">{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={scrollToContact}
                      className={`w-full bg-gradient-to-r ${service.gradient} text-white py-4 px-6 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300`}
                    >
                      <span className="flex items-center justify-center space-x-2">
                        <span>Demander une démo</span>
                        <motion.span
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          →
                        </motion.span>
                      </span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Implementation Services Grid */}
        {activeTab === 'services' && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 gap-8 mb-16 md:grid-cols-3"
          >
            {IMPLEMENTATION_SERVICES.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.03 }}
                className="relative group"
              >
                <div className="h-full p-8 transition-all duration-300 bg-white border-2 border-gray-200 shadow-xl rounded-3xl hover:shadow-2xl hover:border-purple-300">
                  <div className="mb-6 text-6xl">{service.icon}</div>
                  <h3 className="mb-4 text-2xl font-extrabold text-gray-900">{service.title}</h3>
                  <p className="mb-6 text-gray-600">{service.description}</p>

                  {/* Duration & Pricing */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="p-3 border-2 border-blue-100 rounded-xl bg-blue-50/50">
                      <div className="mb-1 text-xs font-semibold text-blue-600">
                        Durée
                      </div>
                      <div className="text-sm font-bold text-gray-800">
                        {service.duration}
                      </div>
                    </div>
                    <div className="p-3 border-2 border-purple-100 rounded-xl bg-purple-50/50">
                      <div className="mb-1 text-xs font-semibold text-purple-600">
                        Tarif
                      </div>
                      <div className="text-sm font-bold text-gray-800">
                        {service.pricing}
                      </div>
                    </div>
                  </div>

                  <ul className="mb-8 space-y-3">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3 text-sm">
                        <span className="flex-shrink-0 w-5 h-5 text-xs font-bold text-white rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mt-0.5">
                          ✓
                        </span>
                        <span className="font-medium text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={scrollToContact}
                    className="w-full px-6 py-4 font-bold text-white transition-all duration-300 shadow-lg rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-xl"
                  >
                    Obtenir un devis
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-16"
        >
          <h3 className="mb-12 text-3xl font-extrabold text-center text-gray-900">
            Pourquoi Choisir ScolApp ?
          </h3>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.08, y: -8 }}
                className="p-8 text-center transition-all duration-300 bg-white border-2 border-gray-200 shadow-lg rounded-2xl hover:shadow-xl hover:border-blue-300 group"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="mb-4 text-5xl transition-transform duration-300"
                >
                  {item.icon}
                </motion.div>
                <h4 className="mb-3 text-lg font-bold text-gray-800">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Support Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="mb-12 text-3xl font-extrabold text-center text-gray-900">
            Notre Engagement Qualité
          </h3>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SUPPORT_FEATURES.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-8 text-center transition-all duration-300 bg-white border-2 border-gray-200 shadow-lg rounded-2xl hover:shadow-xl hover:border-purple-300 group"
              >
                <motion.div
                  whileHover={{ scale: 1.3, rotate: 15 }}
                  className="mb-4 text-5xl transition-transform duration-300"
                >
                  {feature.icon}
                </motion.div>
                <h4 className="mb-3 text-lg font-bold text-gray-800">
                  {feature.title}
                </h4>
                <p className="text-sm text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="p-12 text-center border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-6 text-6xl"
          >
            🎯
          </motion.div>
          
          <h3 className="mb-4 text-3xl font-extrabold text-gray-900">
            Prêt à Démarrer ?
          </h3>
          
          <p className="max-w-2xl mx-auto mb-8 text-xl text-gray-600">
            Demandez une démo personnalisée gratuite et découvrez comment ScolApp 
            peut transformer votre établissement en 30 minutes.
          </p>
          
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <motion.button
              onClick={scrollToContact}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 text-lg font-bold text-white transition-all duration-300 shadow-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl hover:shadow-blue-500/50"
            >
              <span className="flex items-center justify-center space-x-2">
                <span>🎁 Démo Gratuite Maintenant</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
            </motion.button>

            <motion.a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\s/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 text-lg font-bold text-white transition-all duration-300 shadow-2xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-xl"
            >
              <span className="flex items-center justify-center space-x-2">
                <span>💬 WhatsApp Direct</span>
              </span>
            </motion.a>
          </div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-wrap items-center justify-center gap-8 mt-10 text-sm font-medium text-gray-600"
          >
            <div className="flex items-center space-x-2">
              <span className="text-2xl">✅</span>
              <span>30 jours d'essai gratuit</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🔒</span>
              <span>Aucune carte bancaire</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">⚡</span>
              <span>Installation en 2-4 sem</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">💯</span>
              <span>Satisfaction garantie</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}