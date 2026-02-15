'use client';

import { AnimatePresence, motion, useInView, Variants } from 'framer-motion';
import { useRef,useState } from 'react';

// Types
interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
  gradient: string;
  details: string[];
  benefits: string[];
  stats?: {
    label: string;
    value: string;
  }[];
}

interface SubFeature {
  icon: string;
  title: string;
  description: string;
}

// Enhanced features data based on project documentation
const FEATURES: Feature[] = [
  {
    id: 'students',
    icon: '👥',
    title: 'Gestion Complète des Élèves',
    description: 'Dossiers élèves digitalisés avec profils complets, suivi académique, historique et communications parents intégrées',
    color: 'blue',
    gradient: 'from-blue-500 to-cyan-500',
    details: [
      'Profils élèves détaillés avec photos et documents scannés',
      'Gestion complète des tuteurs avec relations multiples (père, mère, tuteur)',
      'Historique académique complet sur plusieurs années',
      'Inscriptions et réinscriptions automatisées par année',
      'Dossiers annuels avec décisions de promotion (promu/redouble/transfert)',
      'Carnet de comportement digital avec incidents et réussites',
      'Gestion des transferts inter-établissements simplifiée',
      'Communication directe parents-école via messagerie intégrée'
    ],
    benefits: [
      'Réduction de 80% du temps administratif (recherche dossiers, mise à jour)',
      'Zéro perte de documents grâce à la digitalisation complète',
      'Amélioration de 60% de la communication avec les familles',
      'Accessibilité 24/7 pour parents depuis portail dédié'
    ],
    stats: [
      { label: 'Gain de temps', value: '80%' },
      { label: 'Satisfaction parents', value: '95%' }
    ]
  },
  {
    id: 'teachers',
    icon: '🎓',
    title: 'Portail Enseignants Tout-en-Un',
    description: 'Plateforme complète pour gérer classes, notes, emplois du temps, présences et évaluations avec carnets digitaux',
    color: 'purple',
    gradient: 'from-purple-500 to-pink-500',
    details: [
      'Tableau de bord personnalisé avec classes assignées',
      'Prise de présence rapide en 1 clic depuis smartphone/tablette',
      'Saisie de notes avec calcul automatique des moyennes pondérées',
      'Création d\'évaluations personnalisées (examens, tests, devoirs)',
      'Gestion des coefficients par matière et par évaluation',
      'Ajout de remarques et appréciations sur bulletins',
      'Suivi de progression individuelle de chaque élève',
      'Communication directe avec parents pour signalements',
      'Consultation emploi du temps avec modifications en temps réel',
      'Gestion de programme scolaire avec suivi d\'avancement'
    ],
    benefits: [
      'Gain de temps de 75% sur correction et saisie notes (calculs automatiques)',
      'Réduction de 90% des erreurs de calcul de moyennes',
      'Suivi pédagogique optimisé avec historique complet accessible',
      'Plus de temps pour l\'enseignement (moins d\'administratif)'
    ],
    stats: [
      { label: 'Temps économisé', value: '75%' },
      { label: 'Erreurs éliminées', value: '90%' }
    ]
  },
  {
    id: 'finances',
    icon: '💳',
    title: 'Système Financier Automatisé',
    description: 'Gestion financière complète avec facturation automatique, paiements en ligne multi-canaux et relances intelligentes',
    color: 'green',
    gradient: 'from-green-500 to-emerald-500',
    details: [
      'Génération automatique de factures selon échéanciers (mensuel/trimestriel/annuel)',
      'Paiements en ligne sécurisés : D-Money, Visa/MasterCard, virements, PayPal',
      'Relances automatiques SMS/Email (J+1, J+3, J+7, J+15, J+30)',
      'Calcul automatique des pénalités de retard configurables',
      'Gestion des réductions (fratries, bourses, cas sociaux)',
      'Grand livre comptable avec double entrée automatique',
      'Rapprochement bancaire et réconciliation simplifiés',
      'Rapports financiers : journal de caisse, vieillissement créances, revenus',
      'Exports comptables (PDF, Excel, CSV) pour logiciels externes',
      'Reçus officiels générés automatiquement après paiement',
      'Tableaux de bord KPIs temps réel (revenus, impayés, objectifs)'
    ],
    benefits: [
      'Augmentation de 40% du taux de recouvrement (relances automatiques)',
      'Réduction de 65% des factures impayées grâce aux rappels systématiques',
      'Automatisation totale : -75% de temps gestion financière',
      'Transparence totale pour parents (consultation factures 24/7)'
    ],
    stats: [
      { label: 'Taux recouvrement', value: '+40%' },
      { label: 'Factures impayées', value: '-65%' }
    ]
  },
  {
    id: 'academic',
    icon: '📚',
    title: 'Gestion Académique Intelligente',
    description: 'Organisation complète de la structure académique : années, périodes, niveaux, classes, matières et emplois du temps optimisés',
    color: 'orange',
    gradient: 'from-orange-500 to-red-500',
    details: [
      'Structuration complète : années académiques, trimestres/semestres',
      'Gestion des cycles (maternelle, primaire, collège, lycée)',
      'Configuration des niveaux (PS, CP, 6e, L1...) et sections (A, B, C)',
      'Attribution automatique des professeurs principaux et salles',
      'Génération d\'emplois du temps avec détection de conflits',
      'Gestion de remplacements et modifications ponctuelles',
      'Planification des examens et contrôles',
      'Suivi des programmes et curricula par matière',
      'Affectation des enseignants aux matières avec coefficients',
      'Organisation multi-campus avec transferts inter-campus simplifiés'
    ],
    benefits: [
      'Optimisation de 70% des ressources (salles, enseignants)',
      'Planification automatisée élimine conflits d\'emploi du temps',
      'Conformité garantie aux programmes officiels',
      'Vision globale sur structure et effectifs en temps réel'
    ],
    stats: [
      { label: 'Optimisation ressources', value: '70%' },
      { label: 'Conflits éliminés', value: '100%' }
    ]
  },
  {
    id: 'attendance',
    icon: '✅',
    title: 'Présence & Assiduité',
    description: 'Suivi de présence digital avec alertes automatiques parents, rapports détaillés et détection d\'absences répétées',
    color: 'indigo',
    gradient: 'from-indigo-500 to-purple-500',
    details: [
      'Prise de présence rapide depuis smartphone/tablette en classe',
      'Statuts détaillés : présent, absent, retard, excusé',
      'Saisie des minutes de retard et motifs d\'absence',
      'Alertes SMS/Email instantanées aux parents en cas de retard/absence',
      'Sessions de présence verrouillables pour éviter modifications',
      'Rapports mensuels automatiques par classe et par élève',
      'Détection automatique d\'anomalies (absences répétées, modèles suspects)',
      'Exports PDF et Excel pour analyses et archivage',
      'Suivi enseignants avec pointage entrée/sortie',
      'Statistiques de présence : taux par classe, par niveau, global'
    ],
    benefits: [
      'Amélioration de 35% de l\'assiduité grâce aux alertes parents',
      'Détection précoce du décrochage scolaire',
      'Transparence totale pour familles (historique accessible 24/7)',
      'Gain de temps : saisie présence en 30 secondes par classe'
    ],
    stats: [
      { label: 'Assiduité améliorée', value: '+35%' },
      { label: 'Temps de saisie', value: '30s' }
    ]
  },
  {
    id: 'evaluation',
    icon: '📊',
    title: 'Évaluations & Bulletins',
    description: 'Système complet d\'évaluation avec génération automatique de bulletins multilingues et décisions de promotion',
    color: 'rose',
    gradient: 'from-rose-500 to-pink-500',
    details: [
      'Création d\'évaluations avec types personnalisables (examen, test, devoir)',
      'Configuration notes maximales et coefficients par évaluation',
      'Saisie de notes avec validation automatique (pas de dépassement)',
      'Calcul automatique de moyennes pondérées par matière',
      'Génération automatique de bulletins par période académique',
      'Calcul de classements (rang par matière et rang général)',
      'Ajout d\'appréciations enseignants par matière',
      'Bulletins multilingues (Français, Anglais, Arabe) selon préférence parent',
      'Publication en 1 clic avec notifications automatiques parents/élèves',
      'Décisions de promotion : promu, redouble, transfert, diplômé',
      'Exports PDF professionnels avec logo école personnalisable',
      'Historique complet des bulletins accessible à vie'
    ],
    benefits: [
      'Réduction de 90% du temps de production bulletins (de 3 semaines à 2 jours)',
      'Zéro erreur de calcul grâce à l\'automatisation complète',
      'Satisfaction parents maximale (accès instantané en ligne)',
      'Conformité aux standards internationaux (IB, British, American, Français)'
    ],
    stats: [
      { label: 'Temps production', value: '-90%' },
      { label: 'Erreurs calcul', value: '0%' }
    ]
  },
  {
    id: 'communication',
    icon: '💬',
    title: 'Communication Multi-Canal',
    description: 'Plateforme de communication intégrée avec notifications automatiques SMS/Email et messagerie école-parents',
    color: 'teal',
    gradient: 'from-teal-500 to-cyan-500',
    details: [
      'Messagerie intégrée enseignants ↔ parents bidirectionnelle',
      'Notifications automatiques SMS/Email (retards, paiements, bulletins)',
      'Annonces à l\'échelle école, classe ou élève individuel',
      'Niveaux d\'urgence : info, warning, urgent',
      'Préférences de notification par utilisateur (heures silencieuses)',
      'Templates de messages personnalisables et multilingues',
      'Historique complet de communications tracé',
      'Envoi groupé de messages ciblés par filtre (classe, niveau, statut paiement)',
      'Accusés de réception et suivi de lecture',
      'Intégration WhatsApp pour messages instantanés',
      'Support notifications push pour applications mobiles'
    ],
    benefits: [
      'Amélioration de 75% de l\'engagement parental',
      'Réduction de 80% des malentendus école-famille',
      'Communication temps réel élimine retards d\'information',
      'Coût SMS réduit de 60% grâce à envois groupés optimisés'
    ],
    stats: [
      { label: 'Engagement parents', value: '+75%' },
      { label: 'Coûts SMS', value: '-60%' }
    ]
  },
  {
    id: 'reports',
    icon: '📈',
    title: 'Rapports & Analytics',
    description: 'Bibliothèque de 30+ rapports avec tableaux de bord interactifs, exports multiples et analytics prédictives',
    color: 'amber',
    gradient: 'from-amber-500 to-orange-500',
    details: [
      'Tableaux de bord temps réel avec KPIs clés (effectifs, finances, présence)',
      'Rapports académiques : distribution notes, taux de réussite, classements',
      'Rapports financiers : revenus, impayés, vieillissement créances, caisse',
      'Rapports présence : taux par classe, absences répétées, statistiques mensuelles',
      'Rapports comparatifs année N vs N-1 pour tendances',
      'Graphiques interactifs Chart.js (courbes, barres, camemberts)',
      'Exports multiples : PDF professionnel, Excel avec formules, CSV',
      'Planification et envoi automatique de rapports périodiques',
      'Rapports personnalisables avec filtres avancés',
      'Analytics prédictives : risques décrochage, prévisions trésorerie',
      'Rapports conformité pour inspections ministérielles'
    ],
    benefits: [
      'Prise de décision data-driven avec métriques temps réel',
      'Gain de temps : génération rapports automatique vs manuel',
      'Vision 360° de l\'établissement en quelques clics',
      'Conformité administrative et audits facilités'
    ],
    stats: [
      { label: 'Rapports disponibles', value: '30+' },
      { label: 'Temps génération', value: '<5min' }
    ]
  }
];

const SUB_FEATURES: SubFeature[] = [
  { 
    icon: '📱', 
    title: 'Applications Mobiles Natives', 
    description: 'iOS (App Store), Android (Play Store) et Web responsive' 
  },
  { 
    icon: '🔒', 
    title: 'Sécurité Niveau Bancaire', 
    description: 'Chiffrement AES-256, sauvegardes quotidiennes automatiques' 
  },
  { 
    icon: '🌐', 
    title: 'Multilingue Complet', 
    description: 'Interface et documents en Français, Anglais et Arabe RTL' 
  },
  { 
    icon: '📊', 
    title: 'Analytics & BI Avancées', 
    description: 'Tableaux de bord intelligents avec prédictions IA' 
  },
  { 
    icon: '💬', 
    title: 'Notifications Intelligentes', 
    description: 'SMS/Email/Push automatiques multilingues personnalisées' 
  },
  { 
    icon: '☁️', 
    title: 'Cloud Haute Disponibilité', 
    description: 'Hébergement sécurisé 99.9% uptime, accès 24/7' 
  },
  { 
    icon: '🔄', 
    title: 'Synchronisation Temps Réel', 
    description: 'Données synchronisées instantanément tous appareils' 
  },
  { 
    icon: '🎨', 
    title: 'Personnalisation Totale', 
    description: 'Logo, couleurs, champs personnalisés, workflows adaptés' 
  },
  { 
    icon: '📤', 
    title: 'Exports Multiformats', 
    description: 'PDF, Excel, CSV pour tous rapports et données' 
  },
  { 
    icon: '🔗', 
    title: 'API REST Complète', 
    description: 'Intégrations illimitées avec systèmes externes' 
  },
  { 
    icon: '👥', 
    title: '9 Rôles Utilisateurs', 
    description: 'Permissions granulaires : Admin, Enseignant, Parent, Élève...' 
  },
  { 
    icon: '🏢', 
    title: 'Multi-Campus Natif', 
    description: 'Gestion centralisée de plusieurs établissements/sites' 
  }
];

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const cardVariants: Variants = {
  rest: { scale: 1, y: 0 },
  hover: { 
    scale: 1.03, 
    y: -8,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

export default function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-gray-50"
      id="fonctionnalites"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 rounded-full left-1/4 w-96 h-96 bg-blue-100/30 blur-3xl" />
        <div className="absolute bottom-0 rounded-full right-1/4 w-96 h-96 bg-purple-100/30 blur-3xl" />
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
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="inline-flex items-center px-4 py-2 mb-6 space-x-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100"
          >
            <span className="text-2xl">⚡</span>
            <span className="text-sm font-semibold text-blue-700">
              12 Modules Intégrés • 100% Digital • Zéro Papier
            </span>
          </motion.div>
          
          <h2 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl">
            Tous les outils pour gérer
            <span className="block mt-2 text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
              votre établissement de A à Z
            </span>
          </h2>
          
          <p className="max-w-3xl mx-auto text-xl leading-relaxed text-gray-600">
            ScolApp offre une suite complète de 12 modules puissants et parfaitement intégrés 
            pour une gestion scolaire efficace, moderne et entièrement automatisée
          </p>
        </motion.div>

        {/* Main Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-6 mb-16 md:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover="hover"
              initial="rest"
              className="relative group"
              onHoverStart={() => setHoveredCard(feature.id)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              <motion.div
                variants={cardVariants}
                className="relative h-full p-6 overflow-hidden transition-all duration-300 bg-white border-2 border-gray-100 shadow-lg cursor-pointer rounded-2xl hover:border-blue-200"
                onClick={() => setActiveFeature(activeFeature === feature.id ? null : feature.id)}
              >
                {/* Background gradient on hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />
                
                {/* Icon with animation */}
                <motion.div
                  animate={hoveredCard === feature.id ? { scale: 1.2, rotate: 5 } : { scale: 1, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10 mb-4 text-5xl"
                >
                  {feature.icon}
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="mb-3 text-xl font-bold text-gray-900 transition-colors group-hover:text-gray-800">
                    {feature.title}
                  </h3>
                  <p className="mb-4 leading-relaxed text-gray-600 transition-colors group-hover:text-gray-700">
                    {feature.description}
                  </p>

                  {/* Stats badges if available */}
                  {feature.stats && feature.stats.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {feature.stats.map((stat, idx) => (
                        <div key={idx} className={`px-2 py-1 text-xs font-bold rounded-lg bg-gradient-to-r ${feature.gradient} text-white`}>
                          {stat.value} {stat.label}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Expand indicator */}
                  <motion.div
                    animate={hoveredCard === feature.id ? { x: 5 } : { x: 0 }}
                    className="flex items-center font-medium text-blue-600"
                  >
                    <span className="text-sm">Explorer le module</span>
                    <motion.span
                      animate={hoveredCard === feature.id ? { x: 3 } : { x: 0 }}
                      className="ml-2"
                    >
                      →
                    </motion.span>
                  </motion.div>
                </div>

                {/* Active indicator */}
                {activeFeature === feature.id && (
                  <motion.div
                    layoutId="activeFeature"
                    className="absolute inset-0 border-2 border-blue-500 rounded-2xl"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Detailed Feature View */}
        <AnimatePresence mode="wait">
          {activeFeature && (
            <motion.div
              key={activeFeature}
              initial={{ opacity: 0, height: 0, y: 20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="mb-16 overflow-hidden"
            >
              {(() => {
                const feature = FEATURES.find(f => f.id === activeFeature);
                if (!feature) return null;

                return (
                  <div className="p-8 bg-white border-2 border-blue-200 shadow-2xl rounded-2xl lg:p-10">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                      <div>
                        <div className="flex items-center mb-6 space-x-4">
                          <span className="text-5xl">{feature.icon}</span>
                          <div>
                            <h3 className="text-3xl font-bold text-gray-900">
                              {feature.title}
                            </h3>
                            <p className="mt-1 text-gray-600">{feature.description}</p>
                          </div>
                        </div>
                        
                        <h4 className="flex items-center mb-4 space-x-2 text-lg font-bold text-gray-800">
                          <span>✨</span>
                          <span>Fonctionnalités détaillées :</span>
                        </h4>
                        <ul className="space-y-3">
                          {feature.details.map((detail, index) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="flex items-start space-x-3"
                            >
                              <span className={`flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-gradient-to-r ${feature.gradient}`}></span>
                              <span className="leading-relaxed text-gray-700">{detail}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="flex items-center mb-4 space-x-2 text-lg font-bold text-gray-800">
                          <span>🎯</span>
                          <span>Bénéfices clés mesurables :</span>
                        </h4>
                        <div className="space-y-4">
                          {feature.benefits.map((benefit, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.2 + index * 0.1 }}
                              className={`p-4 rounded-xl border-2 border-l-4 bg-gradient-to-r from-green-50 to-emerald-50`}
                              style={{ borderLeftColor: `hsl(${index * 15 + 120}, 70%, 50%)` }}
                            >
                              <div className="flex items-start space-x-3">
                                <span className="flex-shrink-0 text-2xl text-green-600">✓</span>
                                <span className="font-semibold leading-relaxed text-gray-800">{benefit}</span>
                              </div>
                            </motion.div>
                          ))}
                        </div>

                        {feature.stats && feature.stats.length > 0 && (
                          <div className="grid grid-cols-2 gap-4 p-6 mt-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
                            {feature.stats.map((stat, idx) => (
                              <div key={idx} className="text-center">
                                <div className={`text-3xl font-bold text-transparent bg-gradient-to-r ${feature.gradient} bg-clip-text`}>
                                  {stat.value}
                                </div>
                                <div className="mt-1 text-sm font-medium text-gray-600">{stat.label}</div>
                              </div>
                            ))}
                          </div>
                        )}

                        <motion.button
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            const contactSection = document.getElementById('contact');
                            if (contactSection) {
                              contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                          }}
                          className={`mt-6 w-full bg-gradient-to-r ${feature.gradient} text-white py-4 px-6 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2`}
                        >
                          <span>Demander une démo de ce module</span>
                          <span>→</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sub Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-16"
        >
          <div className="mb-8 text-center">
            <h3 className="mb-3 text-3xl font-bold text-gray-900">
              Fonctionnalités additionnelles incluses
            </h3>
            <p className="text-lg text-gray-600">
              Tout ce dont vous avez besoin pour une gestion scolaire moderne et efficace
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {SUB_FEATURES.map((subFeature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="p-4 text-center transition-all duration-300 bg-white border-2 border-gray-100 cursor-pointer rounded-xl hover:shadow-lg hover:border-blue-200 group"
              >
                <div className="mb-3 text-3xl transition-transform duration-300 group-hover:scale-110">
                  {subFeature.icon}
                </div>
                <h4 className="mb-2 text-sm font-bold text-gray-800 group-hover:text-blue-600">
                  {subFeature.title}
                </h4>
                <p className="text-xs leading-relaxed text-gray-600">
                  {subFeature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="p-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl lg:p-12"
        >
          <h3 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Prêt à découvrir ScolApp en action ?
          </h3>
          <p className="max-w-2xl mx-auto mb-8 text-lg text-blue-100">
            Demandez votre démo personnalisée gratuite et découvrez comment ScolApp peut 
            transformer la gestion de votre établissement
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="px-8 py-4 font-bold text-blue-600 transition-all duration-300 bg-white shadow-2xl rounded-xl hover:shadow-3xl"
            >
              💬 Demander une démo gratuite
            </motion.button>
            <motion.a
              href="tel:+25377657470"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 font-bold text-white transition-all duration-300 border-2 border-white rounded-xl hover:bg-white hover:text-blue-600"
            >
              📞 Appelez-nous : +253 77 04 94 95
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}