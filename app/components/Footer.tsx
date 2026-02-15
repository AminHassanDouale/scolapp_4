'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: 'Produit',
    links: [
      { label: 'Fonctionnalités', href: '#fonctionnalites' },
      { label: 'Démo gratuite', href: '#contact' },
      { label: 'FAQ', href: '#faq' }
    ]
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact', href: '#contact' },
      { label: 'WhatsApp', href: 'https://wa.me/25377657470' },
      { label: 'Email', href: 'mailto:contact@scolapp.dj' }
    ]
  },
  {
    title: 'Entreprise',
    links: [
      { label: 'À propos de ScolApp', href: '#contact' },
      { label: 'Nos clients', href: '#contact' },
      { label: 'Témoignages', href: '#contact' }
    ]
  },
  {
    title: 'Ressources',
    links: [
      { label: 'Guide de démarrage', href: '#contact' },
      { label: 'Formation incluse', href: '#contact' },
      { label: 'Migration données', href: '#contact' }
    ]
  }
];

const SOCIAL_LINKS = [
  { 
    icon: 'facebook', 
    label: 'Facebook', 
    href: 'https://facebook.com/scolapp', 
    color: 'from-blue-600 to-blue-700' 
  },
  { 
    icon: 'x', 
    label: 'X (Twitter)', 
    href: 'https://x.com/scolapp', 
    color: 'from-gray-800 to-black' 
  },
  
  { 
    icon: 'whatsapp', 
    label: 'WhatsApp', 
    href: 'https://wa.me/25377657470', 
    color: 'from-green-600 to-green-700' 
  },
  { 
    icon: 'email', 
    label: 'Email', 
    href: 'mailto:contact@scolapp.dj', 
    color: 'from-gray-600 to-gray-700' 
  }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 rounded-full left-1/4 w-96 h-96 bg-blue-500/5 blur-3xl" />
        <div className="absolute bottom-0 rounded-full right-1/4 w-96 h-96 bg-purple-500/5 blur-3xl" />
      </div>

      <div className="relative">
        {/* Main Footer Content */}
        <div className="px-4 pt-16 pb-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
            
            {/* Company Info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                {/* Logo */}
                <Link href="/" className="flex items-center mb-6 space-x-3 group">
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    className="flex items-center justify-center w-12 h-12 transition-shadow duration-300 bg-white shadow-lg rounded-xl group-hover:shadow-xl"
                  >
                    <Image 
                      src="/images/tete_logo_1.png" 
                      alt="ScolApp Logo"
                      width={48}
                      height={48}
                      className="rounded-lg"
                    />
                  </motion.div>
                  <div>
                    <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
                      ScolApp SMS
                    </span>
                    <div className="-mt-1 text-sm text-blue-300">School Management System</div>
                  </div>
                </Link>

                <p className="mb-6 leading-relaxed text-blue-200">
                  La solution complète de gestion scolaire pour moderniser votre établissement. 
                  12 modules intégrés, 100% digital, zéro papier. Trusted by 15+ schools in Djibouti.
                </p>

                {/* Contact Info */}
                <div className="mb-6 space-y-3">
                  <motion.a
                    href="mailto:contact@scolapp.dj"
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-3 text-sm text-blue-200 transition-colors hover:text-white"
                  >
                    <span className="text-lg">📧</span>
                    <span>contact@scolapp.dj</span>
                  </motion.a>
                  <motion.a
                    href="tel:+25377657470"
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-3 text-sm text-blue-200 transition-colors hover:text-white"
                  >
                    <span className="text-lg">📞</span>
                    <span>+253 77 04 94 95</span>
                  </motion.a>
                  <motion.a
                    href="https://wa.me/25377657470"
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-3 text-sm text-blue-200 transition-colors hover:text-white"
                  >
                    <span className="text-lg">💬</span>
                    <span>WhatsApp: +253 77 04 94 95</span>
                  </motion.a>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-3 text-sm text-blue-200"
                  >
                    <span className="text-lg">📍</span>
                    <span>Djibouti Ville, République de Djibouti</span>
                  </motion.div>
                </div>

                {/* Mobile Apps */}
                <div className="mb-6">
                  <p className="mb-3 text-sm font-semibold text-blue-300">Disponible bientôt sur :</p>
                  <div className="flex space-x-3">
                    <motion.a
                      href="#app-store"
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="flex items-center px-4 py-2 space-x-2 transition-all duration-300 border rounded-lg bg-black/30 border-white/20 hover:bg-black/50"
                    >
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                      </svg>
                      <div className="text-left">
                        <div className="text-xs text-blue-200"></div>
                        <div className="text-sm font-semibold text-white">App Store</div>
                      </div>
                    </motion.a>
                    
                    <motion.a
                      href="#google-play"
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="flex items-center px-4 py-2 space-x-2 transition-all duration-300 border rounded-lg bg-black/30 border-white/20 hover:bg-black/50"
                    >
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                      </svg>
                      <div className="text-left">
                        <div className="text-xs text-blue-200"></div>
                        <div className="text-sm font-semibold text-white">Google Play</div>
                      </div>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Footer Links */}
            {FOOTER_SECTIONS.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="mb-4 text-sm font-bold tracking-wider text-blue-300 uppercase">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <motion.a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : '_self'}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        whileHover={{ x: 5 }}
                        className="text-sm text-blue-200 transition-colors hover:text-white"
                      >
                        {link.label}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Testimonial Quote */}
        
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0"
            >
              {/* Copyright */}
              <div className="text-sm text-blue-300">
                © {currentYear} ScolApp. Tous droits réservés.
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <span className="text-sm font-semibold text-blue-300">Suivez-nous :</span>
                <div className="flex space-x-3">
                  {SOCIAL_LINKS.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-10 h-10 bg-gradient-to-r ${social.color} rounded-lg flex items-center justify-center text-sm hover:shadow-lg transition-all duration-300 border border-white/20 group`}
                      title={social.label}
                    >
                      {social.icon === 'facebook' && (
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      )}
                      {social.icon === 'x' && (
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      )}
                      {social.icon === 'linkedin' && (
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      )}
                      {social.icon === 'whatsapp' && (
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                      )}
                      {social.icon === 'email' && (
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.946l9.418 7.071 9.418-7.071h.946A1.636 1.636 0 0 1 24 5.457z"/>
                        </svg>
                      )}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Legal Links */}
              <div className="flex space-x-6 text-sm">
                <motion.a
                  href="#contact"
                  whileHover={{ y: -2 }}
                  className="text-blue-300 transition-colors hover:text-white"
                >
                  Confidentialité
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={{ y: -2 }}
                  className="text-blue-300 transition-colors hover:text-white"
                >
                  Conditions
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Back to Top Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.3 }}
          viewport={{ once: true }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed z-50 flex items-center justify-center w-12 h-12 text-white transition-all duration-300 rounded-full shadow-lg bottom-6 right-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-xl"
          aria-label="Retour en haut"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </motion.button>
      </div>
    </footer>
  );
}