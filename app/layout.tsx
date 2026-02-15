import './globals.css'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ScolApp - Logiciel de Gestion Scolaire Complet | EdTech',
  description: 'Solution complète de gestion scolaire pour tous niveaux éducatifs. Interface bilingue, applications mobiles, SMS intégré. Essai gratuit - Démo disponible.',
  keywords: [
    'logiciel gestion scolaire',
    'système gestion éducative', 
    'plateforme école numérique',
    'application mobile école',
    'EdTech francophone',
    'solution éducative bilingue',
    'gestion étudiants',
    'module financier école',
    'bulletins électroniques',
    'emploi du temps automatisé'
  ],
  authors: [{ name: 'ScolApp Team', url: 'https://scolapp.com' }],
  creator: 'ScolApp Team',
  publisher: 'ScolApp',
  applicationName: 'ScolApp',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/images/tete_logo_1.png', sizes: '16x16', type: 'image/png' },
      { url: '/images/tete_logo_1.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/tete_logo_1.png', sizes: '96x96', type: 'image/png' },
    ],
    shortcut: '/images/tete_logo_1.png',
    apple: [
      { url: '/images/tete_logo_1.png', sizes: '180x180', type: 'image/png' },
      { url: '/images/tete_logo_1.png', sizes: '152x152', type: 'image/png' },
      { url: '/images/tete_logo_1.png', sizes: '144x144', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://scolapp.com',
    siteName: 'ScolApp',
    title: 'ScolApp - Logiciel de Gestion Scolaire Complet',
    description: 'Solution complète de gestion scolaire pour tous niveaux éducatifs. Interface bilingue, applications mobiles, SMS intégré.',
    images: [
      {
        url: 'https://scolapp.com/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ScolApp - Interface de gestion scolaire moderne',
        type: 'image/jpeg',
      },
      {
        url: 'https://scolapp.com/images/og-image-square.jpg',
        width: 800,
        height: 800,
        alt: 'Logo ScolApp',
        type: 'image/jpeg',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@scolapp',
    creator: '@scolapp',
    title: 'ScolApp - Logiciel de Gestion Scolaire Complet',
    description: 'Solution complète de gestion scolaire pour tous niveaux éducatifs.',
    images: ['https://scolapp.com/images/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://scolapp.com',
    languages: {
      'fr': 'https://scolapp.com',
      'ar': 'https://scolapp.com/ar',
      'en': 'https://scolapp.com/en',
      'x-default': 'https://scolapp.com',
    },
  },
  verification: {
    google: 'TWTJR6UIZADXKSHIUAWRLD8TCSGOKFCMQS',
    yandex: 'verification_code_here',
    yahoo: 'verification_code_here',
  },
  category: 'education',
  classification: 'Education Software',
  other: {
    'theme-color': '#2563eb',
    'msapplication-TileColor': '#2563eb',
    'msapplication-config': '/browserconfig.xml',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'ScolApp',
    'mobile-web-app-capable': 'yes',
    'application-name': 'ScolApp',
    'msapplication-tooltip': 'ScolApp - Gestion Scolaire',
    'msapplication-starturl': '/',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "ScolApp",
    "url": "https://scolapp.com",
    "logo": "https://scolapp.com/images/testlogo.png",
    "description": "Solution complète de gestion scolaire pour établissements éducatifs avec interface bilingue et applications mobiles",
    "foundingDate": "2020",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "DJ",
      "addressLocality": "Djibouti",
      "addressRegion": "Djibouti"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+253-77-65-74-70",
      "email": "contact@scolapp.com",
      "contactType": "customer service",
      "availableLanguage": ["French", "Arabic"],
      "hoursAvailable": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00"
      }
    },
    "sameAs": [
      "https://www.facebook.com/scolapp",
      "https://www.linkedin.com/company/scolapp",
      "https://twitter.com/scolapp"
    ],
    "industry": "Education Technology",
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "minValue": 10,
      "maxValue": 50
    }
  };

  // Software Application Schema
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "ScolApp",
    "description": "Solution complète de gestion scolaire pour tous niveaux éducatifs avec interface bilingue et applications mobiles",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": ["Web", "iOS", "Android"],
    "url": "https://scolapp.com",
    "downloadUrl": "https://scolapp.com/download",
    "screenshot": [
      "https://scolapp.com/images/screenshot-dashboard.jpg",
      "https://scolapp.com/images/screenshot-mobile.jpg"
    ],
    "featureList": [
      "Gestion des étudiants et profils complets",
      "Module financier intégré avec facturation",
      "Interface bilingue français-arabe",
      "Applications mobiles iOS et Android",
      "Communication SMS automatique",
      "Rapports avancés et analytics",
      "Emplois du temps automatisés",
      "Bulletins de notes électroniques",
      "Portail parents et étudiants",
      "Système de présences"
    ],
    "offers": {
      "@type": "Offer",
      "price": "Sur devis",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2020-01-01"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "ratingCount": "250",
      "bestRating": "5",
      "worstRating": "1"
    },
    "provider": {
      "@type": "Organization",
      "name": "ScolApp",
      "url": "https://scolapp.com",
      "logo": "https://scolapp.com/images/testlogo.png"
    },
    "supportUrl": "https://scolapp.com/support",
    "installUrl": "https://scolapp.com/install"
  };

  // Website Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ScolApp",
    "url": "https://scolapp.com",
    "description": "Logiciel de gestion scolaire complet pour établissements éducatifs",
    "publisher": {
      "@type": "Organization",
      "name": "ScolApp"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://scolapp.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    },
    "inLanguage": ["fr-FR", "ar"],
    "copyrightYear": "2024",
    "copyrightHolder": {
      "@type": "Organization",
      "name": "ScolApp"
    }
  };

  return (
    <html lang="fr">
      <head>
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema)
          }}
        />
        
        {/* Software Application Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareSchema)
          }}
        />
        
        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema)
          }}
        />

        {/* Additional SEO Meta Tags */}
        <meta name="geo.region" content="DJ" />
        <meta name="geo.placename" content="Djibouti" />
        <meta name="geo.position" content="11.572077;43.145647" />
        <meta name="ICBM" content="11.572077, 43.145647" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        
        {/* DNS Prefetch */}
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://scolapp.com" />
      </head>
      <body className="antialiased bg-background">
        {children}
      </body>
    </html>
  )
}