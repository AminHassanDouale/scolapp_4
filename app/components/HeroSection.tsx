'use client';

import { AnimatePresence,motion } from 'framer-motion';
import { useCallback, useEffect, useMemo,useState } from 'react';

// Types
interface GestionModule {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: string;
  gradient: string;
  benefits: string[];
}

interface Stat {
  id: string;
  value: string;
  label: string;
  color: string;
  width: string;
  icon: string;
  trend?: string;
}

interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
  benefit: string;
}

interface DashboardPreviewProps {
  stats: Stat[];
  currentStat: number;
  connectedUsers: number;
}

interface TrustBadge {
  icon: string;
  label: string;
  value: string;
}

// Enhanced Constants
const GESTION_MODULES: GestionModule[] = [
  {
    id: 'evaluations',
    title: 'Évaluations & Bulletins',
    description: 'Création d\'évaluations, saisie de notes et génération automatique de bulletins multilingues',
    color: 'blue',
    icon: '📊',
    gradient: 'from-blue-600 to-purple-600',
    benefits: ['Gain 90% temps', 'Zéro erreur calcul', 'Bulletins automatiques']
  },
  {
    id: 'etudiants',
    title: 'Gestion des Élèves',
    description: 'Dossiers complets, inscriptions, transferts et suivi académique personnalisé',
    color: 'green',
    icon: '👥',
    gradient: 'from-green-600 to-blue-600',
    benefits: ['-80% temps admin', 'Zéro perte dossier', 'Accès 24/7 parents']
  },
  {
    id: 'finances',
    title: 'Système Financier',
    description: 'Facturation auto, paiements en ligne (D-Money, Visa) et relances intelligentes',
    color: 'purple',
    icon: '💳',
    gradient: 'from-purple-600 to-pink-600',
    benefits: ['+40% recouvrement', '-65% impayés', 'Paiements instantanés']
  },
  {
    id: 'academique',
    title: 'Gestion Académique',
    description: 'Années, périodes, niveaux, classes, matières et emplois du temps optimisés',
    color: 'orange',
    icon: '📚',
    gradient: 'from-orange-600 to-red-600',
    benefits: ['70% optimisation', 'Zéro conflit', 'Planning intelligent']
  },
  {
    id: 'presences',
    title: 'Présence & Assiduité',
    description: 'Suivi temps réel, alertes parents instantanées et détection décrochage',
    color: 'cyan',
    icon: '✅',
    gradient: 'from-cyan-600 to-blue-600',
    benefits: ['+35% assiduité', 'Alertes SMS auto', 'Saisie 30 secondes']
  },
  {
    id: 'enseignants',
    title: 'Portail Enseignants',
    description: 'Tableau de bord, carnet notes digital, présences et communications',
    color: 'indigo',
    icon: '👨‍🏫',
    gradient: 'from-indigo-600 to-purple-600',
    benefits: ['-75% temps notes', '-90% erreurs', 'Plus de pédagogie']
  },
  {
    id: 'communication',
    title: 'Communication Multi-Canal',
    description: 'Messagerie intégrée, notifications SMS/Email et annonces ciblées',
    color: 'teal',
    icon: '💬',
    gradient: 'from-teal-600 to-green-600',
    benefits: ['+75% engagement', '-80% malentendus', 'Temps réel']
  },
  {
    id: 'rapports',
    title: 'Rapports & Analytics',
    description: 'Tableaux de bord temps réel, 30+ rapports et exports PDF/Excel',
    color: 'rose',
    icon: '📈',
    gradient: 'from-rose-600 to-pink-600',
    benefits: ['30+ rapports', 'Data-driven', 'Vision 360°']
  }
];

const STATS: Stat[] = [
  { 
    id: 'students', 
    value: '1,500+', 
    label: 'Élèves gérables', 
    color: 'blue', 
    width: '100%', 
    icon: '👥',
    trend: 'Illimité'
  },
  { 
    id: 'attendance', 
    value: '98%', 
    label: 'Précision système', 
    color: 'green', 
    width: '98%', 
    icon: '✅',
    trend: 'Garanti'
  },
  { 
    id: 'modules', 
    value: '12', 
    label: 'Modules intégrés', 
    color: 'purple', 
    width: '100%', 
    icon: '⚙️',
    trend: 'Complet'
  },
  { 
    id: 'roi', 
    value: '350%', 
    label: 'ROI Année 1', 
    color: 'orange', 
    width: '100%', 
    icon: '💰',
    trend: 'Prouvé'
  }
];

const FEATURES: Feature[] = [
  {
    id: 'students',
    icon: '👥',
    title: 'Gestion Élèves',
    description: 'Dossiers digitalisés complets',
    color: 'blue',
    benefit: '-80% temps admin'
  },
  {
    id: 'finances',
    icon: '💳',
    title: 'Finances Auto',
    description: 'Facturation et paiements',
    color: 'green',
    benefit: '+40% recouvrement'
  },
  {
    id: 'academic',
    icon: '📚',
    title: 'Académique',
    description: 'Structure et programmes',
    color: 'purple',
    benefit: '70% optimisation'
  },
  {
    id: 'reports',
    icon: '📊',
    title: 'Analytics',
    description: 'Rapports temps réel',
    color: 'orange',
    benefit: '30+ rapports'
  }
];

const TRUST_BADGES: TrustBadge[] = [
  { icon: '🚀', label: 'Lancement', value: '2025' },
  { icon: '⭐', label: 'Satisfaction cible', value: '98%+' },
  { icon: '🔒', label: 'Sécurité', value: 'AES-256' },
  { icon: '🌍', label: 'Langues', value: 'FR/EN/AR' }
];

const VALUE_PROPS = [
  {
    icon: '⚡',
    title: 'Installation Express',
    description: '2-4 semaines clé en main',
    color: 'from-yellow-400 to-orange-500'
  },
  {
    icon: '💰',
    title: 'ROI Garanti',
    description: '350% dès la 1ère année',
    color: 'from-green-400 to-emerald-500'
  },
  {
    icon: '🎯',
    title: 'Zéro Risque',
    description: 'Essai gratuit 30 jours',
    color: 'from-blue-400 to-cyan-500'
  },
  {
    icon: '🏆',
    title: 'Support Premium',
    description: '7j/7 en français',
    color: 'from-purple-400 to-pink-500'
  }
];

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
};

const slideIn = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 }
};

export default function HeroSection() {
  const [currentGestion, setCurrentGestion] = useState(0);
  const [currentStat, setCurrentStat] = useState(0);
  const [connectedUsers, setConnectedUsers] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);
  const [savingsCounter, setSavingsCounter] = useState(0);

  // Memoized current module
  const currentModule = useMemo(() => GESTION_MODULES[currentGestion], [currentGestion]);

  // Initialize client-side only state
  useEffect(() => {
    setIsClient(true);
    setConnectedUsers(Math.floor(Math.random() * 50) + 15);
  }, []);

  // Savings counter animation
  useEffect(() => {
    const interval = setInterval(() => {
      setSavingsCounter(prev => (prev >= 4200000 ? 0 : prev + 50000));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Gestion modules rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGestion(prev => (prev + 1) % GESTION_MODULES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Stats rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat(prev => (prev + 1) % STATS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Connected users simulation
  useEffect(() => {
    if (!isClient) return;
    
    const interval = setInterval(() => {
      setConnectedUsers(prev => {
        const change = Math.floor(Math.random() * 6) - 3;
        return Math.max(10, Math.min(60, prev + change));
      });
    }, 8000);
    return () => clearInterval(interval);
  }, [isClient]);

  const handleModuleClick = useCallback((index: number) => {
    setCurrentGestion(index);
  }, []);

  const scrollToContact = useCallback(() => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);

  const scrollToFeatures = useCallback(() => {
    const featuresSection = document.getElementById('fonctionnalites');
    if (featuresSection) {
      featuresSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);

  return (
    <main className="relative min-h-screen pt-20 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Enhanced Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute rounded-full w-96 h-96 top-1/4 left-1/4 bg-blue-200/30 blur-3xl" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.6, 0.4]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          className="absolute rounded-full top-3/4 right-1/4 w-[500px] h-[500px] bg-purple-200/30 blur-3xl" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 12, repeat: Infinity, delay: 4 }}
          className="absolute w-64 h-64 rounded-full bottom-1/4 left-1/3 bg-pink-200/30 blur-3xl" 
        />
      </div>

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <section className="py-12 lg:py-20">
          <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            
            {/* Left Column - Enhanced Content */}
            <motion.div
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="space-y-8"
            >
              {/* Enhanced Badge with Launch Alert */}
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center"
              >
                <div className="px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 shadow-lg border-2 border-blue-200">
                  <div className="flex items-center space-x-3 text-blue-700">
                    <motion.span
                      animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 15, -15, 0] 
                      }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      className="text-lg"
                    >
                      🚀
                    </motion.span>
                    <span className="text-sm font-bold">
                      NOUVEAU • Révolutionnez votre gestion scolaire
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Dynamic Heading with module benefits */}
              <motion.div variants={fadeInUp} className="space-y-4">
                <h1 className="text-5xl font-extrabold leading-tight lg:text-6xl xl:text-7xl">
                  <span className="block mb-2 text-gray-900">
                    La première solution
                  </span>
                  <span className="block mb-3 text-gray-900">
                    100% digitale pour
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentModule.id}
                      initial={{ opacity: 0, y: 30, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -30, scale: 0.9 }}
                      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                      <span className={`block bg-gradient-to-r ${currentModule.gradient} bg-clip-text text-transparent`}>
                        {currentModule.title}
                      </span>
                      {/* Module benefits pills */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {currentModule.benefits.map((benefit, idx) => (
                          <motion.span
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 + idx * 0.1 }}
                            className={`px-3 py-1.5 text-sm font-bold rounded-full bg-gradient-to-r ${currentModule.gradient} text-white shadow-lg`}
                          >
                            {benefit}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </h1>
              </motion.div>

              {/* Enhanced Description with Savings Counter */}
              <motion.div
                variants={fadeInUp}
                className="space-y-4"
              >
                <p className="max-w-2xl text-xl leading-relaxed text-gray-700 lg:text-2xl">
                  <span className="font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                    12 modules puissants
                  </span>
                  {' '}pour transformer votre école en{' '}
                  <span className="font-semibold text-gray-900">
                    institution moderne et performante
                  </span>
                  . Zéro papier, zéro perte de temps.
                </p>

                {/* Live Savings Counter */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center px-4 py-3 space-x-3 border-2 border-green-200 bg-green-50 rounded-xl"
                >
                  <span className="text-2xl">💰</span>
                  <div>
                    <div className="text-sm font-semibold text-green-700">Économies potentielles</div>
                    <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text">
                      {savingsCounter.toLocaleString()} DJF/an
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Enhanced Features Grid */}
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-2 gap-4 md:grid-cols-4"
              >
                {FEATURES.map((feature, index) => (
                  <motion.div
                    key={feature.id}
                    variants={slideIn}
                    whileHover={{ scale: 1.08, y: -8 }}
                    onHoverStart={() => setHoveredFeature(feature.id)}
                    onHoverEnd={() => setHoveredFeature(null)}
                    className="relative p-4 transition-all duration-300 border-2 border-gray-100 cursor-pointer bg-white/80 backdrop-blur-sm rounded-2xl group hover:bg-white hover:border-blue-300 hover:shadow-xl"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br from-${feature.color}-100 to-${feature.color}-200 rounded-xl mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                      <span className="text-2xl">
                        {feature.icon}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-center text-gray-900">
                      {feature.title}
                    </div>
                    <div className="mt-1 text-xs text-center text-gray-600">
                      {feature.description}
                    </div>
                    
                    {/* Benefit badge on hover */}
                    <AnimatePresence>
                      {hoveredFeature === feature.id && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.8, y: 10 }}
                          className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-1 text-xs font-bold text-white rounded-full bg-gradient-to-r ${feature.color === 'blue' ? 'from-blue-500 to-blue-600' : feature.color === 'green' ? 'from-green-500 to-green-600' : feature.color === 'purple' ? 'from-purple-500 to-purple-600' : 'from-orange-500 to-orange-600'} whitespace-nowrap shadow-lg`}
                        >
                          {feature.benefit}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </motion.div>

              {/* Value Propositions Grid */}
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-2 gap-3 md:grid-cols-4"
              >
                {VALUE_PROPS.map((prop, index) => (
                  <motion.div
                    key={index}
                    variants={scaleIn}
                    whileHover={{ scale: 1.05, y: -4 }}
                    className={`p-4 text-center transition-all duration-300 bg-gradient-to-br ${prop.color} rounded-2xl shadow-lg text-white`}
                  >
                    <div className="mb-2 text-3xl">{prop.icon}</div>
                    <div className="mb-1 text-xs font-bold">{prop.title}</div>
                    <div className="text-xs opacity-90">{prop.description}</div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Module Indicators with progress */}
              <motion.div
                variants={fadeInUp}
                className="flex items-center justify-between p-4 shadow-md bg-white/60 backdrop-blur-sm rounded-xl"
              >
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-semibold text-gray-700">
                    <span className="text-blue-600">{GESTION_MODULES.length}</span> modules disponibles
                  </span>
                  <div className="flex space-x-1.5">
                    {GESTION_MODULES.map((module, index) => (
                      <motion.button
                        key={module.id}
                        onClick={() => handleModuleClick(index)}
                        whileHover={{ scale: 1.3 }}
                        whileTap={{ scale: 0.9 }}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                          index === currentGestion 
                            ? `bg-gradient-to-r ${module.gradient} scale-125 shadow-lg` 
                            : 'bg-gray-300 hover:bg-gray-400'
                        }`}
                        aria-label={`Sélectionner ${module.title}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-xs font-medium text-gray-500">
                  <span>{currentGestion + 1}/{GESTION_MODULES.length}</span>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4"
                  >
                    ⚙️
                  </motion.div>
                </div>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-4 gap-3"
              >
                {TRUST_BADGES.map((badge, index) => (
                  <motion.div
                    key={index}
                    variants={scaleIn}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="p-3 text-center transition-all duration-300 bg-white border-2 border-gray-100 shadow-md rounded-xl hover:shadow-lg hover:border-blue-200"
                  >
                    <div className="mb-1 text-2xl">{badge.icon}</div>
                    <div className="text-xs font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                      {badge.value}
                    </div>
                    <div className="text-xs text-gray-600">{badge.label}</div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Enhanced CTA Buttons */}
              <motion.div
                variants={fadeInUp}
                className="flex flex-col gap-4 pt-4 sm:flex-row"
              >
                <motion.button
                  onClick={scrollToContact}
                  whileHover={{ scale: 1.03, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative w-full px-8 py-5 overflow-hidden font-bold text-white transition-all duration-300 shadow-2xl sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-2xl hover:shadow-blue-500/50 group"
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2 text-lg">
                    <span>🎁 Essai gratuit 30 jours</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                    >
                      →
                    </motion.span>
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>

                <motion.button
                  onClick={scrollToFeatures}
                  whileHover={{ scale: 1.03, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full px-8 py-5 font-bold text-blue-600 transition-all duration-300 bg-white border-2 border-blue-600 shadow-lg sm:w-auto rounded-2xl hover:bg-blue-50 hover:shadow-xl group"
                >
                  <span className="flex items-center justify-center space-x-2 text-lg">
                    <span>Voir la démo</span>
                    <motion.span
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    >
                      🎬
                    </motion.span>
                  </span>
                </motion.button>
              </motion.div>

              {/* Limited Time Offer Badge */}
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center p-4 space-x-3 border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl"
              >
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-2xl"
                >
                  🔥
                </motion.span>
                <div>
                  <div className="text-sm font-bold text-orange-800">Offre de lancement</div>
                  <div className="text-xs text-orange-700">
                    Rejoignez les premiers adoptants et bénéficiez de tarifs préférentiels à vie
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Enhanced Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <DashboardPreview
                stats={STATS}
                currentStat={currentStat}
                connectedUsers={connectedUsers}
              />

              {/* Floating achievement badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute flex items-center px-4 py-3 space-x-2 bg-white border-2 border-green-200 shadow-2xl -bottom-6 -left-6 rounded-2xl"
              >
                <span className="text-2xl">🎯</span>
                <div>
                  <div className="text-sm font-bold text-green-700">ROI de 350%</div>
                  <div className="text-xs text-gray-600">garanti année 1</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, duration: 0.5 }}
                className="absolute flex items-center px-4 py-3 space-x-2 bg-white border-2 border-blue-200 shadow-2xl -top-6 -right-6 rounded-2xl"
              >
                <span className="text-2xl">⚡</span>
                <div>
                  <div className="text-sm font-bold text-blue-700">Setup 2-4 sem</div>
                  <div className="text-xs text-gray-600">clé en main</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute flex flex-col items-center space-y-2 transform -translate-x-1/2 bottom-8 left-1/2"
      >
        <span className="text-sm font-medium text-gray-600">Découvrez la révolution</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-gray-400 rounded-full"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-2 mx-auto mt-2 bg-blue-600 rounded-full"
          />
        </motion.div>
      </motion.div>
    </main>
  );
}

// Dashboard Preview Component - FIXED
function DashboardPreview({ stats, currentStat, connectedUsers }: DashboardPreviewProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // ✅ AJOUT de la fonction scrollToContact
  const scrollToContact = useCallback(() => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative p-8 border-2 border-gray-200 shadow-2xl bg-white/95 backdrop-blur-xl rounded-3xl"
      >
        {/* Enhanced Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
              <span className="text-lg font-bold text-white">S</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute w-3 h-3 bg-green-400 border-2 border-white rounded-full -top-1 -right-1"
              />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">ScolApp Demo</h3>
              <p className="text-xs text-gray-500">Interface temps réel</p>
            </div>
          </div>
          <div className="flex space-x-1.5">
            {[
              { color: 'bg-red-500', label: 'Fermer' },
              { color: 'bg-yellow-500', label: 'Réduire' },
              { color: 'bg-green-500', label: 'Agrandir' }
            ].map((btn, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.2 }}
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                className={`w-3.5 h-3.5 ${btn.color} rounded-full cursor-pointer`}
                title={btn.label}
              />
            ))}
          </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-2 gap-5 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              whileHover={{ scale: 1.03, y: -4 }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              className={`relative p-5 rounded-2xl cursor-pointer transition-all duration-300 overflow-hidden ${
                currentStat === index 
                  ? `bg-gradient-to-br from-${stat.color}-100 to-${stat.color}-200 ring-2 ring-${stat.color}-400 ring-opacity-50 shadow-lg` 
                  : `bg-gradient-to-br from-${stat.color}-50 to-${stat.color}-100 hover:shadow-md`
              }`}
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">{stat.icon}</span>
                  {stat.trend && (
                    <motion.span 
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="px-2 py-1 text-xs font-bold text-green-700 bg-green-100 rounded-full"
                    >
                      {stat.trend}
                    </motion.span>
                  )}
                </div>
                
                <motion.div
                  animate={hoveredCard === index ? { scale: 1.1 } : { scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`text-3xl font-bold text-${stat.color}-700 mb-1`}
                >
                  {stat.value}
                </motion.div>
                
                <div className="mb-3 text-sm font-medium text-gray-700">{stat.label}</div>
                
                <div className="relative w-full h-2.5 bg-white/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: hoveredCard === index ? '100%' : stat.width }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-600 shadow-sm`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enhanced Progress Sections */}
        <div className="mb-8 space-y-5">
          <div className="p-4 transition-all duration-300 bg-white rounded-xl group hover:shadow-md">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-lg">📈</span>
                <span className="font-semibold text-gray-700 transition-colors group-hover:text-gray-900">
                  Capacité système
                </span>
              </div>
              <span className="text-sm font-bold text-blue-600">Illimitée</span>
            </div>
            <div className="relative w-full h-3 overflow-hidden bg-gray-200 rounded-full">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                className="h-full rounded-full shadow-md bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
              />
            </div>
          </div>

          <div className="p-4 transition-all duration-300 bg-white rounded-xl group hover:shadow-md">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-lg">💰</span>
                <span className="font-semibold text-gray-700 transition-colors group-hover:text-gray-900">
                  Potentiel d'économies
                </span>
              </div>
              <span className="text-sm font-bold text-green-600">Jusqu'à 80%</span>
            </div>
            <div className="relative w-full h-3 overflow-hidden bg-gray-200 rounded-full">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '80%' }}
                transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                className="h-full rounded-full shadow-md bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500"
              />
            </div>
          </div>
        </div>

        {/* Demo Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50"
        >
          <div className="flex items-center space-x-3">
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative w-3 h-3"
            >
              <div className="absolute inset-0 bg-green-500 rounded-full" />
              <div className="absolute inset-0 bg-green-400 rounded-full animate-ping" />
            </motion.div>
            <span className="text-sm font-semibold text-gray-700">Interface de démonstration</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="px-4 py-2 text-xs font-bold text-white rounded-lg bg-gradient-to-r from-blue-600 to-purple-600"
          >
            Essayer gratuitement
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Enhanced Floating Icons */}
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 10, -10, 0]
        }}
        transition={{ duration: 5, repeat: Infinity }}
        whileHover={{ scale: 1.1 }}
        className="absolute flex items-center justify-center w-16 h-16 text-2xl text-white shadow-2xl cursor-pointer -top-6 -right-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl"
      >
        🚀
      </motion.div>

      <motion.div
        animate={{ 
          y: [0, -12, 0],
          rotate: [0, -10, 10, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        className="absolute flex items-center justify-center w-16 h-16 text-2xl text-white shadow-2xl cursor-pointer -bottom-6 -left-6 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl"
      >
        💎
      </motion.div>

      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 15, -15, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 2 }}
        whileHover={{ scale: 1.2 }}
        className="absolute flex items-center justify-center w-12 h-12 text-xl text-white shadow-2xl cursor-pointer rounded-xl top-1/2 -left-8 bg-gradient-to-br from-purple-500 to-pink-500"
      >
        ⭐
      </motion.div>

      <motion.div
        animate={{ 
          scale: [1, 1.15, 1],
          rotate: [0, -12, 12, 0]
        }}
        transition={{ duration: 4.5, repeat: Infinity, delay: 1.5 }}
        whileHover={{ scale: 1.2 }}
        className="absolute flex items-center justify-center w-12 h-12 text-xl text-white shadow-2xl cursor-pointer rounded-xl top-1/2 -right-8 bg-gradient-to-br from-orange-500 to-red-500"
      >
        🔥
      </motion.div>
    </div>
  );
}