'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface TimelineItem {
  date: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

const TIMELINE_ITEMS: TimelineItem[] = [
  {
    date: 'Jan 2025',
    title: 'DESIGN FIGMA',
    description: 'Création des maquettes interactives et prototypes UX/UI pour la plateforme ScolApp',
    icon: '🎨',
    color: 'bg-lime-400'
  },
  {
    date: 'Fév 2025',
    title: 'CONSULTATION',
    description: 'Analyse des besoins avec direction, agent comptable, enseignants et tuteurs',
    icon: '🤝',
    color: 'bg-green-400'
  },
  {
    date: 'Mar 2025',
    title: 'DÉVELOPPEMENT',
    description: 'Développement Laravel backend et interfaces React frontend',
    icon: '💻',
    color: 'bg-teal-400'
  },
  {
    date: 'Mai 2025',
    title: 'INTÉGRATION',
    description: 'Finalisation modules et intégrations systèmes existants',
    icon: '🔧',
    color: 'bg-blue-400'
  },
  {
    date: 'Juin 2025',
    title: 'VALIDATION',
    description: 'Tests utilisateurs et validation par toutes les parties prenantes',
    icon: '✅',
    color: 'bg-indigo-400'
  },
  {
    date: 'Juil 2025',
    title: 'LANCEMENT',
    description: 'Formation équipes, déploiement production et mise en service complète',
    icon: '🚀',
    color: 'bg-purple-400'
  }
];

export default function TimelineSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

  return (
    <section 
      ref={sectionRef}
      className="py-16 bg-gray-50"
      id="timeline"
    >
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h3 className="text-3xl font-bold tracking-wider text-gray-700">
            TIMELINE PROJET SCOLAPP
          </h3>
        </motion.div>

        {/* Horizontal Timeline */}
        <div className="relative overflow-x-auto">
          <div className="flex items-center justify-between min-w-full" style={{ minWidth: '1200px' }}>
            
            {/* Timeline items */}
            {TIMELINE_ITEMS.map((item, index) => (
              <div key={index} className="relative flex flex-col items-center" style={{ flex: '1 1 200px' }}>
                
                {/* Vertical line to circle */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`w-1 h-20 ${item.color} origin-bottom mb-2`}
                />
                
                {/* Circle with icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                  whileHover={{ scale: 1.1 }}
                  className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center text-white text-2xl shadow-lg mb-4 relative z-10`}
                >
                  {item.icon}
                </motion.div>

                {/* Date */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.5 }}
                  className="mb-4 text-lg font-bold text-gray-800"
                >
                  {item.date}
                </motion.div>

                {/* Content card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.6 }}
                  className="max-w-xs p-4 text-center bg-white border border-gray-200 rounded-lg shadow-md"
                >
                  <h4 className="mb-3 text-sm font-bold tracking-wide text-gray-800">
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </motion.div>

                {/* Connecting line to next item */}
                {index < TIMELINE_ITEMS.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 + 0.8 }}
                    className="absolute right-0 z-0 h-1 origin-left top-24 left-8 bg-gradient-to-r from-current to-gray-300"
                    style={{ 
                      width: 'calc(100% + 50px)',
                      color: item.color.replace('bg-', '#').replace('-400', '')
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Main horizontal line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="absolute left-0 right-0 h-2 origin-left rounded-full top-24 bg-gradient-to-r from-lime-400 via-green-400 via-teal-400 via-blue-400 via-indigo-400 to-purple-400"
            style={{ transform: 'translateY(8px)', zIndex: -1 }}
          />
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="p-6 mt-16 text-center bg-white shadow-sm rounded-xl"
        >
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-2xl font-bold text-gray-800">7 mois</div>
              <div className="text-sm text-gray-600">Janvier - Juillet 2025</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">6 phases</div>
              <div className="text-sm text-gray-600">Méthodologie complète</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">Rentrée 2025</div>
              <div className="text-sm text-gray-600">Prêt pour septembre</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}