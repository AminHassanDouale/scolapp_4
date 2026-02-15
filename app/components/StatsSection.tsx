'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect,useRef, useState } from 'react';

interface Stat {
  id: string;
  value: string;
  label: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
}

const STATS: Stat[] = [
  {
    id: 'time-saving',
    value: '80%',
    label: 'Temps économisé',
    description: 'Réduction massive du temps administratif grâce à l\'automatisation intelligente',
    icon: '⏰',
    color: 'text-blue-400',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'paper-free',
    value: '100%',
    label: 'Zéro papier',
    description: 'Documents numériques, bulletins et rapports totalement dématérialisés',
    icon: '🌱',
    color: 'text-green-400',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    id: 'roi',
    value: '350%',
    label: 'ROI garanti',
    description: 'Retour sur investissement dès la première année d\'utilisation',
    icon: '💎',
    color: 'text-purple-400',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: 'cost-reduction',
    value: '65%',
    label: 'Coûts réduits',
    description: 'Économies substantielles sur les frais administratifs et opérationnels',
    icon: '💰',
    color: 'text-yellow-400',
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    id: 'accuracy',
    value: '99.9%',
    label: 'Précision système',
    description: 'Élimination totale des erreurs de saisie et calculs automatisés',
    icon: '🎯',
    color: 'text-red-400',
    gradient: 'from-red-500 to-pink-500'
  },
  {
    id: 'modules',
    value: '12',
    label: 'Modules intégrés',
    description: 'Solution complète couvrant tous les aspects de la gestion scolaire',
    icon: '⚙️',
    color: 'text-indigo-400',
    gradient: 'from-indigo-500 to-purple-500'
  }
];

const ENVIRONMENTAL_BENEFITS = [
  {
    icon: '🌍',
    title: 'Impact Environnemental',
    description: 'Réduction de 85% de l\'empreinte carbone administrative',
    stat: '-85%'
  },
  {
    icon: '📋',
    title: 'Économie Papier',
    description: 'Plus de 10,000 feuilles économisées par école et par an',
    stat: '10K+'
  },
  {
    icon: '⚡',
    title: 'Cloud Éco-Responsable',
    description: 'Infrastructure cloud optimisée et serveurs verts certifiés',
    stat: '100%'
  },
  {
    icon: '♻️',
    title: 'Processus Durables',
    description: 'Workflows numériques pour un avenir éducatif plus vert',
    stat: 'Durable'
  }
];

const KEY_BENEFITS = [
  {
    icon: '🚀',
    title: 'Installation Express',
    value: '2-4 sem',
    description: 'Mise en place rapide et formation incluse'
  },
  {
    icon: '🔒',
    title: 'Sécurité Maximale',
    value: 'AES-256',
    description: 'Cryptage bancaire de vos données'
  },
  {
    icon: '📱',
    title: 'Multi-Plateformes',
    value: '100%',
    description: 'Web, iOS, Android - Accessible partout'
  },
  {
    icon: '🌐',
    title: 'Multilingue',
    value: '3 langues',
    description: 'Français, Anglais, Arabe supportés'
  }
];

export default function StatsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [hoveredStat, setHoveredStat] = useState<string | null>(null);
  const [animatedValues, setAnimatedValues] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    if (isInView) {
      STATS.forEach((stat) => {
        const numericValue = parseInt(stat.value);
        if (!isNaN(numericValue)) {
          let current = 0;
          const increment = numericValue / 50;
          const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
              current = numericValue;
              clearInterval(timer);
            }
            setAnimatedValues(prev => ({
              ...prev,
              [stat.id]: Math.floor(current)
            }));
          }, 30);
        }
      });
    }
  }, [isInView]);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900"
      id="statistiques"
    >
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.15),transparent_50%)]" />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute right-0 rounded-full top-1/4 w-96 h-96 bg-blue-500/20 blur-3xl" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.6, 0.4]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          className="absolute left-0 rounded-full bottom-1/4 w-96 h-96 bg-purple-500/20 blur-3xl" 
        />
      </div>

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={isInView ? { scale: 1 } : { scale: 0.9 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center px-6 py-3 mb-6 border-2 rounded-full bg-white/10 backdrop-blur-sm border-white/20"
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="mr-2 text-lg"
            >
              📊
            </motion.span>
            <span className="text-sm font-bold text-blue-200">
              Impact Mesurable & Résultats Garantis
            </span>
          </motion.div>
          
          <h2 className="mb-6 text-4xl font-extrabold text-white md:text-5xl lg:text-6xl">
            Des Résultats qui Parlent
            <span className="block mt-2 text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text">
              D'Eux-Mêmes
            </span>
          </h2>
          
          <p className="max-w-3xl mx-auto text-xl leading-relaxed text-blue-100">
            ScolApp ne fait pas de promesses en l'air. Voici les résultats concrets que vous 
            obtiendrez dès les premières semaines d'utilisation.
          </p>
        </motion.div>

        {/* Main Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 gap-6 mb-16 md:grid-cols-2 lg:grid-cols-3"
        >
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
              whileHover={{ scale: 1.05, y: -10 }}
              onHoverStart={() => setHoveredStat(stat.id)}
              onHoverEnd={() => setHoveredStat(null)}
              className="relative group"
            >
              <div className="h-full p-8 transition-all duration-300 border bg-white/10 backdrop-blur-lg rounded-2xl border-white/20 hover:border-white/40 hover:bg-white/15">
                
                {/* Background glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-500`} />
                
                {/* Icon with enhanced animation */}
                <motion.div
                  animate={hoveredStat === stat.id ? { 
                    scale: 1.3, 
                    rotate: 15,
                    y: -5
                  } : { 
                    scale: 1, 
                    rotate: 0,
                    y: 0
                  }}
                  transition={{ duration: 0.3, type: "spring" }}
                  className="relative z-10 mb-4 text-5xl"
                >
                  {stat.icon}
                </motion.div>

                {/* Value with counter animation */}
                <motion.div
                  className={`text-5xl font-extrabold mb-2 ${stat.color} relative z-10`}
                >
                  {stat.value.includes('%') 
                    ? `${animatedValues[stat.id] || 0}%`
                    : stat.value
                  }
                </motion.div>

                {/* Label */}
                <h3 className="relative z-10 mb-3 text-xl font-bold text-white">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="relative z-10 text-sm leading-relaxed text-blue-200">
                  {stat.description}
                </p>

                {/* Animated bottom border */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={hoveredStat === stat.id ? { width: '100%' } : { width: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute bottom-0 left-0 h-1.5 bg-gradient-to-r ${stat.gradient} rounded-b-2xl`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Key Benefits Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="grid grid-cols-2 gap-4 mb-16 md:grid-cols-4"
        >
          {KEY_BENEFITS.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-6 text-center transition-all duration-300 border bg-white/5 backdrop-blur-lg rounded-xl border-white/10 hover:bg-white/10 hover:border-white/20 group"
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="mb-3 text-4xl transition-transform duration-300"
              >
                {benefit.icon}
              </motion.div>
              <div className="mb-2 text-2xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
                {benefit.value}
              </div>
              <h4 className="mb-2 text-sm font-bold text-white">
                {benefit.title}
              </h4>
              <p className="text-xs text-blue-200">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Environmental Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="p-8 mb-12 border md:p-12 bg-gradient-to-br from-green-900/30 to-emerald-900/30 backdrop-blur-lg rounded-3xl border-green-500/20"
        >
          <div className="mb-10 text-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-4 text-5xl"
            >
              🌱
            </motion.div>
            <h3 className="mb-4 text-3xl font-extrabold text-white">
              Engagement Environnemental Fort
            </h3>
            <p className="max-w-2xl mx-auto text-lg text-green-100">
              ScolApp contribue activement à la préservation de l'environnement 
              grâce à la dématérialisation complète des processus administratifs
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ENVIRONMENTAL_BENEFITS.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: 1.6 + index * 0.1 }}
                whileHover={{ scale: 1.08, y: -8 }}
                className="relative p-6 text-center transition-all duration-300 bg-white/10 rounded-2xl hover:bg-white/15 group"
              >
                <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl group-hover:opacity-100" />
                
                <motion.div
                  whileHover={{ scale: 1.3, rotate: 10 }}
                  className="relative z-10 mb-3 text-4xl transition-transform duration-300"
                >
                  {benefit.icon}
                </motion.div>
                
                <div className="relative z-10 mb-2 text-2xl font-bold text-green-300">
                  {benefit.stat}
                </div>
                
                <h4 className="relative z-10 mb-2 font-bold text-white transition-colors duration-300 group-hover:text-green-200">
                  {benefit.title}
                </h4>
                
                <p className="relative z-10 text-sm text-green-100 transition-colors duration-300 group-hover:text-white">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA Section */}
       
      </div>
    </section>
  );
}