'use client';

import { AnimatePresence, motion, useInView, Variants } from 'framer-motion';
import { useRef,useState } from 'react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  tags?: string[];
  featured?: boolean;
}

interface ContactInfo {
  icon: string;
  title: string;
  content: string;
  action: string;
  link?: string;
}

const FAQ_DATA: FAQItem[] = [
  // Implementation & Déploiement
  {
    id: 'implementation-time',
    question: 'Combien de temps faut-il pour implémenter ScolApp dans mon établissement ?',
    answer: 'L\'implémentation complète de ScolApp prend généralement entre 2 à 4 semaines selon la taille de votre établissement. Phase 1 (Semaine 1) : Configuration initiale et migration des données existantes. Phase 2 (Semaine 2) : Formation intensive de vos équipes (admin, enseignants, caissiers). Phase 3 (Semaine 3) : Tests en conditions réelles et ajustements. Phase 4 (Semaine 4) : Lancement officiel et support rapproché. Notre équipe vous accompagne à chaque étape pour garantir une transition en douceur et zéro interruption de vos activités.',
    category: 'Implémentation',
    tags: ['déploiement', 'temps', 'installation'],
    featured: true
  },
  {
    id: 'training-support',
    question: 'Quelle formation proposez-vous pour mon personnel ?',
    answer: 'Formation complète multi-niveaux adaptée à chaque rôle : (1) Administrateurs : 2 jours de formation intensive sur tous les modules, (2) Enseignants : 1 jour sur la prise de présence, saisie de notes et communication parents, (3) Caissiers/Comptables : 1 jour sur la gestion financière et paiements, (4) Parents : Webinaires d\'orientation + vidéos tutoriels + guide PDF. Tous les supports sont en Français, Anglais et Arabe. Support continu : Chat en direct, tickets prioritaires, webinaires mensuels de mise à jour.',
    category: 'Implémentation',
    tags: ['formation', 'support', 'accompagnement']
  },
  {
    id: 'data-migration-process',
    question: 'Comment se passe la migration de mes données existantes (Excel, anciens logiciels) ?',
    answer: 'Migration 100% prise en charge par notre équipe technique : Étape 1 - Audit de vos données actuelles (Excel, papier, ancien système). Étape 2 - Nettoyage et normalisation des données. Étape 3 - Import automatisé avec validation ligne par ligne. Étape 4 - Vérification croisée avec vous avant validation finale. Nous préservons TOUT : historique des notes depuis 5 ans, paiements passés, dossiers élèves complets. Garantie zéro perte de données avec sauvegarde de vos fichiers originaux.',
    category: 'Implémentation',
    tags: ['migration', 'données', 'import']
  },

  // Sécurité & Conformité
  {
    id: 'data-security',
    question: 'Mes données sensibles sont-elles vraiment sécurisées avec ScolApp ?',
    answer: 'Sécurité de niveau bancaire garantie ! Chiffrement AES-256 pour toutes les données (mêmes standards que les banques internationales). Hébergement dans des datacenters certifiés ISO 27001 et SOC 2. Conformité RGPD complète avec droits d\'accès, rectification et suppression. Sauvegardes automatiques quotidiennes + snapshots horaires. Authentification multi-facteurs (2FA) pour tous les administrateurs. Logs d\'audit complets : qui a fait quoi, quand. Serveurs redondants : vos données existent en 3 copies géographiquement séparées. En 5 ans, zéro faille de sécurité, zéro perte de données.',
    category: 'Sécurité',
    tags: ['sécurité', 'protection', 'RGPD'],
    featured: true
  },
  {
    id: 'access-control',
    question: 'Comment contrôler qui voit quoi dans le système ?',
    answer: 'Système RBAC (Role-Based Access Control) ultra-granulaire avec 9 rôles prédéfinis : Super Admin (accès total), Admin École (gestion complète), Directeur (supervision), Enseignant (classes assignées uniquement), Surveillant (présence uniquement), Caissier (paiements), Comptable (finances vue lecture), Parent (uniquement ses enfants), Élève (uniquement ses propres données). Chaque rôle a son portail dédié avec ZÉRO accès aux données hors périmètre. Exemple : Un parent ne verra JAMAIS les données des autres familles, un enseignant ne verra QUE ses classes. Logs d\'accès complets pour audit.',
    category: 'Sécurité',
    tags: ['permissions', 'rôles', 'accès']
  },
  {
    id: 'backup-recovery',
    question: 'Que se passe-t-il si mes données sont perdues ou corrompues ?',
    answer: 'Protection à 3 niveaux contre toute perte : Niveau 1 - Sauvegardes automatiques quotidiennes (conservées 90 jours). Niveau 2 - Snapshots horaires (conservés 7 jours) pour restauration rapide. Niveau 3 - Réplication géographique en temps réel (vos données existent simultanément à 3 endroits différents). Restauration ultra-rapide : En cas de problème, restauration complète en moins de 30 minutes. Historique des modifications : Capacité de revenir en arrière sur n\'importe quelle action (soft delete). Garantie contractuelle 99.9% de disponibilité avec compensation financière si non respectée.',
    category: 'Sécurité',
    tags: ['sauvegarde', 'restauration', 'protection']
  },

  // Tarification & ROI
  {
    id: 'pricing-model',
    question: 'Combien coûte ScolApp et comment est calculé le prix ?',
    answer: 'Notre tarification est personnalisée selon les besoins spécifiques de votre établissement. Le prix varie en fonction de plusieurs facteurs : Nombre d\'élèves de votre établissement, Modules souhaités (académique, financier, communication, etc.), Niveau de personnalisation requis, Formation et accompagnement nécessaires, Configuration multi-campus ou mono-campus. Nous proposons des formules adaptées à tous les types d\'établissements : Petites écoles maternelles et primaires, Écoles moyennes (collège/lycée), Grandes institutions et universités, Réseaux multi-campus et franchises scolaires. Demandez votre devis personnalisé gratuit : Notre équipe analyse vos besoins spécifiques, Vous propose une solution sur mesure, Tarification transparente sans frais cachés. Inclus dans tous nos devis : Formation complète de votre personnel, Migration gratuite de vos données existantes, Support technique dédié 7j/7, Mises à jour automatiques et gratuites à vie, Hébergement sécurisé et sauvegardes quotidiennes, Documentation et ressources complètes. Essai gratuit 30 jours disponible pour tester la plateforme avant tout engagement. Facilités de paiement : Options mensuelles, trimestrielles ou annuelles selon votre trésorerie.',
    category: 'Tarification',
    tags: ['prix', 'coût', 'abonnement', 'devis'],
    featured: true
  },
  {
    id: 'roi-calculation',
    question: 'Quel retour sur investissement puis-je espérer avec ScolApp ?',
    answer: 'ROI moyen constaté chez nos clients : 350% dès la première année ! Économies directes mesurables : -80% temps administratif (automatisation totale des tâches répétitives - ce qui prenait 5 jours se fait maintenant en 1 jour), -60% coûts papier et impression (bulletins, factures, registres entièrement digitalisés), -90% erreurs de calcul (notes, paiements, présence automatisés et vérifiés), -50% temps gestion financière (factures et relances automatiques), -75% coûts de communication (SMS/Emails automatisés vs appels manuels). Gains financiers constatés : +40% taux de recouvrement paiements (relances SMS/Email automatiques réduisent les impayés de 65%), +25% nouvelles inscriptions (image moderne et professionnelle de l\'école attire parents), -75% litiges parents/école (transparence totale en temps réel élimine malentendus), Réduction significative coûts personnel administratif (3 personnes font efficacement le travail de 10), Élimination pénalités retard CNSS/impôts grâce aux alertes automatiques. Exemple concret École 300 élèves : Investissement annuel : Sur devis personnalisé selon vos besoins, Économies + gains annuels estimés : ~6 000 000 DJF minimum, ROI net potentiel : +350% à +500% selon profil établissement, Retour sur investissement complet : Généralement atteint en 3-4 mois. Bénéfices non quantifiables mais majeurs : Satisfaction parents multipliée (accès 24/7 aux infos enfants), Réputation de l\'école considérablement améliorée, Qualité pédagogique accrue (enseignants se concentrent sur enseignement), Temps enseignants optimisé (moins d\'administratif, plus de pédagogie), Réduction stress et charge mentale équipes. Demandez votre étude ROI personnalisée gratuite incluant projection détaillée sur 3 ans adaptée à votre situation.',
    category: 'Tarification',
    tags: ['ROI', 'économies', 'rentabilité', 'retour investissement']
  },
  {
    id: 'payment-options',
    question: 'Quels modes de paiement acceptez-vous pour l\'abonnement ScolApp ?',
    answer: 'Flexibilité maximale de paiement adaptée à votre trésorerie : Paiement mensuel par virement bancaire (BCI, Saba Bank, Banque de Djibouti, toutes banques locales et internationales), Paiement trimestriel avec facilité de trésorerie (répartition optimale de la charge budgétaire), Paiement annuel (possibilité de négociation tarifaire avantageuse selon devis), Carte bancaire Visa/MasterCard (paiement sécurisé en ligne), Chèques acceptés pour paiement échelonné ou annuel, Virements SWIFT pour établissements internationaux. Facturation simplifiée et conforme : Facture officielle générée automatiquement avec tous les détails, Compatible avec budgets et subventions gouvernementales/ONG, Paiement échelonné en plusieurs tranches possible pour première année (selon accord commercial), Possibilité d\'étalement sur exercice budgétaire pour écoles publiques, Aucun engagement de durée minimum (résiliation libre après période contractuelle initiale). Aucun coût caché garanti - Transparence totale : Pas de frais de setup ou d\'installation cachés, Pas de frais supplémentaires pour formation du personnel, Pas de frais additionnels pour migration des données, Pas de frais mensuels de support technique, Mises à jour et améliorations incluses à vie dans l\'abonnement, Pas de frais par utilisateur (utilisateurs illimités). Devis détaillé fourni avec tous les coûts explicités avant toute signature de contrat. Possibilité d\'essai gratuit 30 jours complets pour validation et tests avant tout investissement financier.',
    category: 'Tarification',
    tags: ['paiement', 'facturation', 'abonnement', 'facilités']
  },
  {
    id: 'custom-quote-process',
    question: 'Comment obtenir un devis personnalisé pour mon école ?',
    answer: 'Processus simple, rapide et sans engagement en 4 étapes claires : Étape 1 - Prise de contact initiale (5 minutes) : Remplissez notre formulaire de contact en ligne ou appelez-nous directement au +253 77 04 94 95, Indiquez simplement : nombre d\'élèves actuels, niveaux enseignés (maternelle/primaire/collège/lycée), modules souhaités (académique/financier/communication), Réponse garantie de notre équipe commerciale sous 2h maximum (jours ouvrables). Étape 2 - Analyse approfondie de vos besoins (30-45 min) : Rendez-vous téléphonique, visioconférence Zoom/Meet ou visite sur site selon votre préférence, Discussion détaillée sur vos défis actuels, objectifs et contraintes, Démonstration live personnalisée des fonctionnalités les plus pertinentes pour vous, Questions/réponses approfondies avec expert ScolApp, Aucun engagement commercial à ce stade - consultation gratuite et sans pression. Étape 3 - Réception proposition personnalisée (sous 48h) : Devis détaillé parfaitement adapté à votre profil avec tarification claire et transparente, Étude ROI prévisionnelle sur 3 ans (économies + gains attendus), Plan d\'implémentation complet avec calendrier précis et jalons, Proposition détaillée de formation et accompagnement de vos équipes, Conditions commerciales et facilités de paiement possibles. Étape 4 - Finalisation et démarrage projet : Ajustements et négociations selon vos retours et contraintes budgétaires, Signature contrat et activation immédiate de votre période d\'essai gratuit 30 jours, Début planifié de migration données et sessions de formation équipes, Accompagnement rapproché durant toute la phase de transition. Documents fournis dans le devis complet : Grille tarifaire détaillée par module et fonctionnalité, Planning d\'implémentation étape par étape avec responsabilités, Contrat de niveau de service (SLA) avec engagements formels, Conditions générales de vente claires et conformes, Liste complète support et garanties incluses, Références clients similaires à votre établissement. Demandez votre devis gratuit personnalisé maintenant - Aucune obligation d\'achat ni engagement !',
    category: 'Tarification',
    tags: ['devis', 'personnalisé', 'processus', 'tarif', 'proposition'],
    featured: true
  },

  // Fonctionnalités Techniques
  {
    id: 'mobile-access',
    question: 'ScolApp fonctionne-t-il sur smartphones et tablettes ?',
    answer: 'Accès multi-plateforme complet et optimisé ! Applications natives haute performance : App iOS (disponible sur App Store) pour iPhone et iPad, App Android (disponible sur Google Play) pour tous smartphones et tablettes Android, Interface web responsive ultra-moderne pour tous navigateurs (Chrome, Safari, Firefox, Edge). Fonctionnalités mobiles complètes : Prise de présence en 1 clic depuis smartphone en classe, Saisie et consultation de notes en déplacement, Notifications push instantanées en temps réel (retards élèves, nouveaux paiements, bulletins publiés), Consultation bulletins et factures en mode hors-ligne, Upload photos pour documents élèves (pièces identité, certificats médicaux), Signature électronique documents administratifs. Synchronisation temps réel automatique entre tous vos appareils (smartphone, tablette, ordinateur). Parents et enseignants adorent la mobilité : 90% des actions quotidiennes se font depuis mobile, Interface intuitive nécessitant zéro formation, Économie de temps considérable (plus besoin d\'être au bureau).',
    category: 'Fonctionnalités',
    tags: ['mobile', 'tablette', 'application', 'iOS', 'Android'],
    featured: true
  },
  {
    id: 'offline-mode',
    question: 'Puis-je utiliser ScolApp sans connexion Internet ?',
    answer: 'Mode hors-ligne intelligent intégré nativement ! Fonctions disponibles offline complet : Consultation de toutes les données déjà chargées (listes complètes élèves, emplois du temps, historique notes), Prise de présence complète (synchronisation automatique dès reconnexion Internet), Visualisation et téléchargement bulletins et factures précédemment générés, Saisie de notes et observations (enregistrement local puis sync cloud). Synchronisation automatique intelligente : Dès que connexion Internet retrouvée, toutes vos actions locales sont automatiquement synchronisées vers le cloud, Algorithme de priorité intelligente : données critiques (présence, paiements) synchronisées en premier, Indicateur visuel temps réel du statut de synchronisation dans l\'interface, Gestion automatique des conflits en cas de modifications simultanées. Cas d\'usage idéaux pour mode offline : Zones géographiques à connexion Internet instable ou intermittente, Prise de présence dans cours de sport (terrains, gymnases), Événements et sorties scolaires hors établissement, Zones rurales avec couverture réseau limitée. Note importante : Certaines fonctions nécessitent obligatoirement Internet actif (génération de nouveaux bulletins PDF, traitement paiements en ligne temps réel, envoi notifications push/SMS/Email, synchronisation multi-utilisateurs instantanée).',
    category: 'Fonctionnalités',
    tags: ['hors-ligne', 'offline', 'synchronisation', 'sans internet']
  },
  {
    id: 'multilingual-support',
    question: 'ScolApp est-il vraiment disponible en plusieurs langues ?',
    answer: 'Support multilingue natif COMPLET et professionnel ! 3 langues intégrées de qualité professionnelle : Français (langue par défaut complète), Arabe (interface complète RTL right-to-left + génération bulletins conformes), Anglais (pour écoles internationales et bilingues). Personnalisation totale par utilisateur : Chaque utilisateur (admin, enseignant, parent, élève) choisit SA langue d\'interface préférée, Parents reçoivent automatiquement SMS/emails dans LEUR langue configurée, Bulletins scolaires générés automatiquement dans la langue du parent destinataire, Interface administration multilingue pour établissements bilingues/trilingues. Qualité de traduction professionnelle garantie : Pas de Google Translate automatique - traductions natives réalisées par locuteurs natifs, Terminologie éducative précise, technique et contextuelle, Documents officiels (bulletins, certificats, reçus) strictement conformes aux standards internationaux, Révisions régulières par experts pédagogiques locaux. Unique en Afrique francophone : Seule plateforme de gestion scolaire avec support Arabe natif de qualité professionnelle (pas une simple traduction automatique), Interface complète RTL (right-to-left) respectant normes typographiques arabes, Adaptation culturelle (calendriers islamiques, terminologie religieuse appropriée). Plus de 15 écoles internationales et bilingues nous font confiance à Djibouti et dans toute la région.',
    category: 'Fonctionnalités',
    tags: ['langue', 'multilingue', 'arabe', 'français', 'anglais', 'RTL']
  },
  {
    id: 'customization-options',
    question: 'Puis-je personnaliser ScolApp selon les spécificités de mon école ?',
    answer: 'Personnalisation ultra-flexible et complète ! Éléments personnalisables standard inclus : Logo officiel et couleurs institutionnelles de l\'école sur tous les documents (bulletins, factures, certificats), Champs personnalisés illimités pour fiches élèves (religion, groupe sanguin, allergies, langues parlées, etc.), Catégories de frais entièrement sur mesure (scolarité, inscription, cantine, transport, bus, activités parascolaires, uniforme, fournitures, excursions), Calendrier académique totalement adapté à vos besoins (trimestres, semestres, quadrimestres, système américain, etc.), Types d\'évaluations personnalisés selon votre pédagogie (Contrôles Continus, Devoirs Surveillés, Examens, Oraux, TP, TD, Projets), Modèles de bulletins configurables (format, design graphique, informations affichées, logo, en-tête), Règles de tarification manuelles ultra-flexibles (bourses sociales, réductions fratries, cas sociaux, arrangements spéciaux), Messages et templates de notifications entièrement personnalisables par type. Développements spécifiques sur demande : Notre équipe de développement peut créer des modules additionnels selon vos besoins absolument uniques, Intégrations custom avec vos systèmes existants spécifiques, Workflows et processus métier adaptés à votre organisation particulière, Rapports et tableaux de bord sur mesure selon vos KPIs. Vous gardez 100% VOTRE identité institutionnelle tout en bénéficiant de la puissance technologique complète de ScolApp.',
    category: 'Fonctionnalités',
    tags: ['personnalisation', 'customisation', 'adaptation', 'sur-mesure']
  },

  // Intégration & Compatibilité
  {
    id: 'integration-systems',
    question: 'ScolApp peut-il s\'intégrer avec mes systèmes existants (comptabilité, RH, etc.) ?',
    answer: 'API REST complète et moderne pour intégrations illimitées ! Intégrations natives prêtes à l\'emploi : Logiciels comptables majeurs (QuickBooks, Sage, Ciel Compta, SAP, Oracle Financials), Outils de gestion RH et paie (pour gestion complète du personnel enseignant et administratif), Plateformes email professionnelles (Gmail/Google Workspace, Outlook/Microsoft 365, Exchange Server), Services SMS locaux et internationaux (Twilio, Africa\'s Talking, fournisseurs locaux Djibouti), Passerelles de paiement en ligne (D-Money,CAC PAY, WAAFI API complète, Stripe Visa/MasterCard, PayPal), Google Workspace et Microsoft 365 (SSO, calendriers, stockage documents). API REST moderne et documentée : Documentation technique complète et détaillée pour développeurs, Webhooks temps réel pour notifications instantanées événements système, Authentification sécurisée OAuth2 standard industrie, Formats de données standards JSON et XML pour compatibilité universelle, Rate limiting et pagination pour performances optimales, Environnement sandbox pour tests sans risque. Connecteurs personnalisés sur demande : Notre équipe technique développe des connecteurs sur mesure pour vos systèmes legacy ou spécifiques, Coût variable selon complexité technique de l\'intégration, Délai standard de développement : 2-4 semaines selon scope, Support et maintenance inclus après déploiement. Export universel de données : Export complet de toutes vos données vers Excel/CSV/PDF pour import facile vers n\'importe quel système tiers, Possibilité d\'exports programmés automatiques (quotidiens, hebdomadaires, mensuels), Aucun verrouillage de données - vous gardez toujours contrôle total.',
    category: 'Intégration',
    tags: ['API', 'intégration', 'connexion', 'comptabilité', 'RH']
  },
  {
    id: 'google-microsoft-integration',
    question: 'Puis-je synchroniser ScolApp avec Google Classroom ou Microsoft Teams ?',
    answer: 'Synchronisation bidirectionnelle complète avec plateformes éducatives cloud ! Intégration Google Workspace Education : Import automatique complet des élèves et classes depuis Google Classroom, Synchronisation calendrier bidirectionnelle (emplois du temps ScolApp → Google Calendar automatiquement), SSO Google (Single Sign-On - connexion unique avec compte Google existant), Partage transparent de documents Google Drive dans communications ScolApp, Synchronisation listes contacts pour emails. Intégration Microsoft 365 Education : Import automatique des classes et élèves depuis Microsoft Teams, Synchronisation Outlook Calendar bidirectionnelle pour emplois du temps, SSO Microsoft (Azure Active Directory - connexion avec compte Microsoft), Intégration SharePoint pour stockage centralisé et partage de documents, Synchronisation OneDrive pour fichiers personnels. Avantages majeurs pour utilisateurs : Élèves et enseignants utilisent leurs identifiants habituels (pas de nouveau mot de passe à retenir), Emplois du temps automatiquement visibles dans calendriers personnels Google/Outlook, Réduction drastique de saisie manuelle et erreurs humaines, Écosystème digital unifié et cohérent pour toute la communauté scolaire, Transition facilitée vers digital (outils déjà familiers). Roadmap 2026 confirmée : Intégration native Zoom et Google Meet pour lancer visioconférences directement depuis interface ScolApp, Enregistrement automatique sessions et stockage cloud, Présence automatique lors des cours en ligne.',
    category: 'Intégration',
    tags: ['Google', 'Microsoft', 'SSO', 'Classroom', 'Teams']
  },

  // Gestion Financière
  {
    id: 'online-payment-methods',
    question: 'Quels modes de paiement en ligne sont disponibles pour les parents ?',
    answer: 'Paiements en ligne multi-canaux ultra-sécurisés ! Méthodes de paiement acceptées localement et internationalement : D-Money (Mobile Money Djibouti), CAC PAY, WAAFI - paiement instantané 24/7 sans frais bancaires, Visa et MasterCard - toutes cartes bancaires internationales acceptées, Virement bancaire électronique - génération automatique de RIB/IBAN pour chaque facture, Orange Money et Telesom - pour couverture zone régionale (Somaliland, Éthiopie), PayPal - spécialement pour familles expatriées et paiements internationaux, Western Union et MoneyGram - pour transferts internationaux. Processus parent ultra-simplifié : Connexion sécurisée au portail parent personnel, Visualisation claire de toutes les factures en attente ou payées, Un seul clic sur bouton "Payer en ligne", Choix intuitif de la méthode de paiement préférée, Paiement 100% sécurisé avec protocole 3D Secure bancaire, Reçu officiel généré et envoyé immédiatement par email + SMS. Sécurité paiement niveau bancaire : Passerelle de paiement certifiée PCI-DSS niveau 1 (norme bancaire internationale la plus stricte), Aucune donnée bancaire sensible jamais stockée sur nos serveurs, Tokenisation complète des cartes bancaires pour sécurité maximale, Notifications anti-fraude en temps réel et surveillance 24/7, Chiffrement SSL/TLS 256-bit pour toutes les transactions. Commission transparente et compétitive : Transactions carte bancaire : 2-3% (tarif standard du marché, négociable selon volume), Mobile Money,Virements bancaires : Gratuit (aucune commission ScolApp), Parents voient montant exact à payer avant confirmation.',
    category: 'Finance',
    tags: ['paiement', 'D-Money', 'Visa', 'en ligne', 'mobile money', 'WAAFI', 'CAC PAY'],
    featured: true
  },
  {
    id: 'automated-invoicing',
    question: 'Comment fonctionne la génération automatique de factures ?',
    answer: 'Automatisation financière totale de A à Z ! Génération intelligente et automatisée : Configuration unique initiale de votre grille tarifaire complète (scolarité, inscription, réinscription, cantine, bus, activités parascolaires, fournitures, uniforme, etc.), Choix flexible d\'échéancier par élève ou par classe (mensuel sur 10 mois, trimestriel 3 versements, annuel paiement unique), Le système génère AUTOMATIQUEMENT toutes les factures pour l\'année académique complète, Envoi automatique programmé des emails et SMS aux parents 5 jours AVANT chaque échéance de paiement. Règles de tarification ultra-flexibles : Réductions fratries configurables (exemple : 2e enfant -10%, 3e enfant -15%, 4e+ -20%), Bourses sociales avec modulation manuelle possible au cas par cas, Tarifs différenciés automatiques par niveau scolaire (maternelle ≠ primaire ≠ collège ≠ lycée), Période de grâce configurable (standard 5 jours avant application pénalités de retard), Arrondis automatiques pour faciliter paiements (50 DJF, 100 DJF, etc.). Système de relances automatiques multicanal : J+1 après échéance : Rappel amical automatique par SMS, J+3 : Email de relance détaillé avec lien paiement direct, J+7 : SMS + Email simultanés aux parents + notification interne admin/comptable, J+15 : Escalade automatique vers direction avec alerte, J+30 : Génération automatique de mise en demeure formelle officielle. Résultats concrets mesurés chez nos clients : Zéro oubli de facturation (100% automatisé), -40% de factures impayées grâce aux relances systématiques, -75% de temps de gestion administrative financière, +35% de satisfaction parents (clarté et transparence totales).',
    category: 'Finance',
    tags: ['factures', 'automatisation', 'relances', 'échéancier']
  },
  {
    id: 'financial-reports',
    question: 'Quels rapports financiers puis-je générer avec ScolApp ?',
    answer: 'Bibliothèque exhaustive de 20+ rapports financiers professionnels ! Rapports quotidiens temps réel : Journal de caisse détaillé (toutes entrées et sorties du jour avec références), Réconciliation automatique des paiements par méthode (cash, virement, Mobile Money, carte), Liste actualisée des factures arrivées à échéance aujourd\'hui avec relances. Rapports mensuels complets : Revenus mensuels détaillés par catégorie de frais (scolarité, cantine, bus, activités, etc.), Taux de recouvrement global et ventilé par classe/niveau, Analyse vieillissement des créances (J+0, J+30, J+60, J+90+) avec alertes, Grand livre comptable complet conforme normes OHADA/SYSCOHADA, Comparatif paiements reçus vs paiements attendus (prévisionnel vs réalisé), Statistiques impayés par motif et par profil famille. Rapports annuels stratégiques : Analyse comparative revenus par année académique (tendances pluriannuelles), Comparatifs détaillés année N vs année N-1 vs année N-2, Prévisionnel de trésorerie avec projections budgétaires, Répartition complète des revenus par filière, niveau et campus, Rapports de conformité fiscale pour administration. Formats d\'export professionnels multiples : PDF haute qualité pour présentations direction, conseil d\'administration, actionnaires, Excel avec formules pour analyses comptables approfondies et simulations, CSV pour import direct vers logiciels comptabilité externe (Sage, Ciel, QuickBooks), Impression papier optimisée si nécessaire. Tableaux de bord interactifs temps réel : Widgets KPIs financiers clés : revenus du jour, semaine, mois vs objectifs, Graphiques interactifs dynamiques Chart.js (courbes, barres, camemberts), Alertes automatiques intelligentes (objectif mensuel non atteint à J-5, retards excessifs détectés, anomalies dans encaissements), Indicateurs prédictifs basés sur historique et tendances.',
    category: 'Finance',
    tags: ['rapports', 'comptabilité', 'analyses', 'trésorerie', 'KPI']
  },

  // Support & Assistance
  {
    id: 'support-availability',
    question: 'Quel est le niveau de support technique que vous offrez ?',
    answer: 'Support premium multi-canal disponible 7 jours sur 7 ! Canaux de support disponibles : Chat en direct intégré (support temps réel 8h-20h tous les jours y compris week-ends), Email support prioritaire (réponse garantie <2h pendant heures ouvrées), Téléphone hotline dédiée +253 77 04 94 95 (ligne directe experts francophones), Système de tickets avec suivi dédié et SLA garantis, Équipe francophone native basée physiquement à Djibouti (compréhension contexte local). SLA (Service Level Agreement) garantis contractuellement : Questions techniques urgentes bloquantes : Réponse <30 minutes, résolution <2h, Questions normales non-bloquantes : Réponse <2 heures ouvrées, résolution <24h, Demandes de développement ou personnalisation : Première réponse <24h avec planning, Bugs critiques affectant production : Résolution garantie <4h avec compensation financière si dépassement, Pénalités appliquées automatiquement si SLA non respectés. Ressources de support additionnelles 24/7 : Base de connaissances exhaustive (200+ articles détaillés classés par thématique), Vidéos tutoriels HD professionnels (français, arabe, anglais avec sous-titres), Webinaires mensuels interactifs (présentation nouveautés + session Q&A en direct), Documentation PDF complète téléchargeable par rôle utilisateur (admin, enseignant, parent, caissier), Guides de démarrage rapide illustrés étape par étape. Support proactif et préventif : Monitoring système automatisé 24/7 avec alertes temps réel, Maintenance préventive et alertes anticipées avant problèmes potentiels, Suggestions personnalisées d\'optimisation basées sur usage réel de votre école, Accompagnement renforcé durant périodes critiques (rentrée scolaire, examens, publication bulletins), Gestionnaire de compte dédié pour grands établissements (500+ élèves).',
    category: 'Support',
    tags: ['assistance', 'help', 'aide', 'hotline', 'SLA']
  },
  {
    id: 'updates-maintenance',
    question: 'À quelle fréquence ScolApp est-il mis à jour ? Y a-t-il des interruptions ?',
    answer: 'Mises à jour continues et innovations permanentes sans AUCUNE interruption ! Fréquence de mises à jour : Nouvelles fonctionnalités majeures : Déploiement trimestriel (Mars, Juin, Septembre, Décembre), Améliorations et optimisations mineures : Déploiements mensuels réguliers, Correctifs de sécurité critiques : Déploiement immédiat dès que nécessaire (même jour si urgence), Optimisations de performance : Déploiements hebdomadaires transparents, Nouvelles intégrations : Ajouts continus selon demandes clients et évolutions marché. Déploiement zéro downtime garanti : Toutes mises à jour effectuées pendant heures creuses nocturnes (2h-5h heure locale Djibouti), Technique avancée "blue-green deployment" (zéro interruption de service jamais), Rollback automatique instantané en cas de moindre problème détecté, Vous découvrez les nouveautés au réveil le matin - aucune action requise ! Process de communication transparent : Email d\'annonce détaillé envoyé 5 jours avant chaque mise à jour majeure, Changelog technique complet visible dans interface admin (historique complet), Webinaire live de démonstration des nouvelles fonctionnalités avec Q&A, Option inscription beta test pour écoles pilotes volontaires (tester en avant-première). Vous gardez le contrôle total : Activation progressive possible de nouvelles fonctions (pas forcé d\'utiliser immédiatement), Formation de vos équipes organisée AVANT activation de nouvelles fonctions majeures, Pas de surprise - roadmap produit partagée et transparente, Feedback clients intégré dans priorisation développements futurs.',
    category: 'Support',
    tags: ['mises à jour', 'maintenance', 'évolutions', 'innovations']
  },

  // Cas d\'usage Spécifiques
  {
    id: 'multi-campus-management',
    question: 'ScolApp gère-t-il les écoles avec plusieurs campus ou filiales ?',
    answer: 'Architecture multi-campus native et scalable ! Gestion centralisée pour direction générale : Tableau de bord consolidé unique avec vue globale tous campus, Vue synthétique des effectifs et finances agrégés tous sites, Rapports comparatifs détaillés inter-campus (benchmarking interne), Administration centralisée des utilisateurs, rôles et paramètres globaux, Gestion unifiée de la base de données élèves/personnel. Autonomie opérationnelle locale par campus : Chaque campus dispose de son propre administrateur local avec permissions adaptées, Calendriers académiques différenciés possibles par campus (trimesters vs semesters), Grilles tarifaires spécifiques configurables par campus selon zone géographique, Personnel enseignant et administratif assigné et géré par campus, Reporting local pour directeur de campus avec drill-down détails. Transferts inter-campus ultra-simplifiés : Transfert administratif d\'un élève entre campus en seulement 2 clics, Historique académique complet automatiquement préservé et transféré, Dossiers financiers transférés avec soldes et factures en cours, Notifications automatiques envoyées aux parents lors du transfert, Continuité totale garantie sans ressaisie manuelle de données. Cas d\'usage clients réels : École avec campus séparés primaire + collège + lycée sur sites différents, Réseau de franchises scolaires sous même marque et direction, Institution multi-sites géographiques (urbain + rural, plusieurs villes), Groupes scolaires privés avec plusieurs établissements. Tarification avantageuse : Un seul abonnement global couvre tous les campus (pas de multiplication de licences), Facturation basée sur nombre total d\'élèves tous campus confondus, Économies d\'échelle significatives pour réseaux importants.',
    category: 'Cas d\'usage',
    tags: ['multi-campus', 'filiales', 'réseau', 'franchise']
  },
  {
    id: 'international-curriculum',
    question: 'ScolApp supporte-t-il les programmes internationaux (IB, British, American) ?',
    answer: 'Flexibilité totale pour TOUS les systèmes éducatifs internationaux ! Programmes et curricula officiellement supportés : Système français complet (maternelle → lycée, préparation Baccalauréat français), Programme IB (International Baccalaureate) : PYP (Primary Years), MYP (Middle Years), DP (Diploma) avec modules CAS et TOK, Curriculum britannique (IGCSE, GCSE, AS-Levels, A-Levels), Système éducatif américain (GPA, système Credits, Transcripts officiels, SAT prep), Programmes éducatifs arabes complets (cycles islamiques traditionnels et modernes), Systèmes mixtes et bilingues (franco-arabe, anglo-arabe, etc.), Programmes africains nationaux (BEPC, Baccalauréat djiboutien, etc.). Adaptations pédagogiques spécifiques : Systèmes de notation entièrement configurables (notation sur 20, lettres A-F, GPA sur échelle 4.0, pourcentages, etc.), Coefficients et pondérations matières totalement configurables par niveau et programme, Génération bulletins strictement conformes aux standards internationaux officiels de chaque programme, Terminologie éducative adaptée automatiquement selon programme choisi, Calculs de moyennes selon règles officielles spécifiques de chaque système éducatif. Fonctionnalités multilingues avancées : Bulletins scolaires générés automatiquement dans langue officielle du programme (français, anglais, arabe), Notes et appréciations des enseignants saisies en version multilingue si nécessaire, Traductions techniques certifiées des termes pédagogiques officiels, Support complet des transcripts officiels pour admissions universitaires internationales. Plus de 15 écoles internationales prestigieuses nous font confiance à Djibouti et dans toute la région (Somalia, Éthiopie, Érythrée).',
    category: 'Cas d\'usage',
    tags: ['international', 'IB', 'programmes', 'British', 'American']
  },
  {
    id: 'special-education',
    question: 'ScolApp peut-il gérer des besoins éducatifs spéciaux ou programmes individualisés ?',
    answer: 'Outils complets dédiés à l\'inclusion scolaire et personnalisation pédagogique ! Fonctionnalités d\'inclusion et besoins spéciaux : Profils élèves détaillés avec besoins éducatifs spéciaux documentés (dyslexie, dyspraxie, TDAH, TSA autisme, handicap moteur, déficience auditive/visuelle, etc.), Plans d\'Accompagnement Personnalisés (PAP) et Projets Personnalisés de Scolarisation (PPS) digitalisés, Adaptations pédagogiques d\'évaluations configurables (tiers-temps supplémentaire, supports adaptés, matériel spécifique autorisé), Notes confidentielles médicales accessibles uniquement aux enseignants assignés et personnel autorisé, Alertes automatiques contextuelles pour enseignants concernés (rappels adaptations obligatoires). Suivi individualisé ultra-personnalisé : Définition d\'objectifs pédagogiques individualisés par élève (au-delà des objectifs classe), Grilles d\'évaluation par compétences spécifiques adaptées, Bulletins scolaires totalement adaptés (appréciations qualitatives prioritaires vs notes chiffrées), Réunions de suivi ESS (Équipe de Suivi de Scolarisation) planifiées et documentées dans système, Communication renforcée et facilitée avec familles et partenaires médico-sociaux, Historique complet et traçabilité des aménagements et progrès. Confidentialité et protection renforcées : Accès aux informations médicales sensibles strictement contrôlé par rôles et permissions granulaires, Données sensibles chiffrées avec niveau de sécurité supplémentaire (double encryption), Conformité totale aux réglementations strictes de protection des mineurs et données santé, Logs d\'audit complets de tous les accès aux dossiers sensibles. Utilisé avec succès par des établissements spécialisés (ULIS, SEGPA, IME) et sections inclusives d\'écoles ordinaires.',
    category: 'Cas d\'usage',
    tags: ['inclusion', 'handicap', 'PAP', 'PPS', 'personnalisation', 'besoins spéciaux']
  }
];

const CONTACT_INFO: ContactInfo[] = [
  {
    icon: '📞',
    title: 'Téléphone',
    content: '+253 77 04 94 95',
    action: 'Appelez-nous maintenant',
    link: 'tel:+25377657470'
  },
  {
    icon: '📧',
    title: 'Email',
    content: 'contact@scolapp.dj',
    action: 'Envoyez-nous un email',
    link: 'mailto:contact@scolapp.dj'
  },
  {
    icon: '💬',
    title: 'WhatsApp',
    content: '+253 77 04 94 95',
    action: 'Chattez avec nous',
    link: 'https://wa.me/25377657470'
  },
  {
    icon: '📍',
    title: 'Adresse',
    content: 'Djibouti Ville, République de Djibouti',
    action: 'Visitez nos bureaux'
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

// FAQ Section Component
function FAQSection() {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const categories = ['Tous', ...Array.from(new Set(FAQ_DATA.map(item => item.category)))];
  
  // Filter FAQ based on category and search
  const filteredFAQ = FAQ_DATA.filter(item => {
    const matchesCategory = selectedCategory === 'Tous' || item.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Featured FAQs
  const featuredFAQs = FAQ_DATA.filter(item => item.featured);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setSearchQuery(''); // Clear search when changing category
  };

  return (
    <section 
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50"
      id="faq"
    >
      <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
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
            className="inline-flex items-center px-4 py-2 mb-6 space-x-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100"
          >
            <span className="text-2xl">💡</span>
            <span className="text-sm font-semibold text-blue-700">
              Questions Fréquemment Posées
            </span>
          </motion.div>
          
          <h2 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl">
            Tout ce que vous devez
            <span className="block mt-2 text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
              savoir sur ScolApp
            </span>
          </h2>
          
          <p className="max-w-3xl mx-auto text-xl text-gray-600">
            Trouvez rapidement les réponses à vos questions les plus courantes. 
            Notre FAQ couvre tous les aspects de ScolApp.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="🔍 Rechercher une question (ex: prix, sécurité, mobile...)"
              className="w-full px-6 py-4 pr-12 text-lg transition-all duration-300 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute text-gray-400 transition-colors duration-200 -translate-y-1/2 right-4 top-1/2 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          {searchQuery && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-3 text-sm text-gray-600"
            >
              {filteredFAQ.length} résultat{filteredFAQ.length > 1 ? 's' : ''} trouvé{filteredFAQ.length > 1 ? 's' : ''} pour "{searchQuery}"
            </motion.p>
          )}
        </motion.div>

        {/* Featured FAQs - Only show when no search */}
        {!searchQuery && selectedCategory === 'Tous' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-6 mb-12 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl"
          >
            <div className="flex items-center mb-4 space-x-2">
              <span className="text-2xl">⭐</span>
              <h3 className="text-xl font-bold text-gray-900">Questions Essentielles</h3>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {featuredFAQs.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveItem(item.id);
                    document.getElementById(item.id)?.scrollIntoView({ 
                      behavior: 'smooth', 
                      block: 'center' 
                    });
                  }}
                  className="flex items-start p-4 space-x-3 text-left transition-all duration-300 bg-white border border-blue-200 rounded-xl hover:shadow-md hover:border-blue-400 group"
                >
                  <span className="mt-1 text-xl transition-transform duration-300 group-hover:scale-110">💎</span>
                  <span className="flex-1 font-medium text-gray-700 group-hover:text-blue-600">
                    {item.question}
                  </span>
                  <svg className="flex-shrink-0 w-5 h-5 text-blue-500 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => {
              const count = category === 'Tous' 
                ? FAQ_DATA.length 
                : FAQ_DATA.filter(item => item.category === category).length;
              
              return (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCategoryClick(category)}
                  className={`px-5 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-300 hover:text-blue-600 hover:shadow-md'
                  }`}
                >
                  <span>{category}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    selectedCategory === category
                      ? 'bg-white/20'
                      : 'bg-gray-100'
                  }`}>
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-4"
        >
          {filteredFAQ.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-20 text-center"
            >
              <span className="text-6xl">🔍</span>
              <h3 className="mt-4 text-2xl font-bold text-gray-900">Aucun résultat trouvé</h3>
              <p className="mt-2 text-gray-600">
                Essayez une autre recherche ou <button onClick={scrollToContact} className="font-semibold text-blue-600 hover:underline">contactez notre équipe</button>
              </p>
            </motion.div>
          ) : (
            filteredFAQ.map((item, index) => (
              <motion.div
                key={item.id}
                id={item.id}
                variants={itemVariants}
                className={`overflow-hidden transition-all duration-300 bg-white border-2 rounded-2xl hover:shadow-xl ${
                  activeItem === item.id 
                    ? 'border-blue-500 shadow-lg' 
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <motion.button
                  onClick={() => setActiveItem(activeItem === item.id ? null : item.id)}
                  className="flex items-start justify-between w-full p-6 text-left transition-colors duration-200 hover:bg-gray-50"
                >
                  <div className="flex items-start flex-1 pr-4 space-x-4">
                    <span className="flex items-center justify-center flex-shrink-0 w-8 h-8 mt-1 text-sm font-bold text-blue-600 bg-blue-100 rounded-lg">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <span className="block text-lg font-bold text-gray-900">
                        {item.question}
                      </span>
                      {item.tags && item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 text-xs font-medium text-blue-700 rounded-lg bg-blue-50"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: activeItem === item.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-purple-100"
                  >
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </motion.div>
                </motion.button>
                
                <AnimatePresence>
                  {activeItem === item.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pt-4 pb-6 leading-relaxed text-gray-700 border-t-2 border-gray-100">
                        <div className="pl-12 prose prose-blue max-w-none">
                          {item.answer}
                        </div>
                        {item.featured && (
                          <div className="flex items-center px-4 py-3 pl-12 mt-4 space-x-2 border-l-4 border-yellow-400 bg-yellow-50 rounded-r-xl">
                            <span className="text-xl">⭐</span>
                            <span className="text-sm font-semibold text-yellow-800">
                              Question fréquemment demandée par nos clients
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-2 gap-6 p-8 mt-16 md:grid-cols-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl"
        >
          {[
            { label: 'Questions', value: FAQ_DATA.length, icon: '❓' },
            { label: 'Catégories', value: categories.length - 1, icon: '📂' },
            { label: 'Taux de satisfaction', value: '98%', icon: '😊' },
            { label: 'Temps réponse moy.', value: '<2h', icon: '⚡' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
              className="text-center"
            >
              <div className="mb-2 text-3xl">{stat.icon}</div>
              <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-medium text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="p-10 mt-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl"
        >
          <span className="text-5xl">🤔</span>
          <h3 className="mt-4 mb-3 text-3xl font-bold text-white">
            Vous ne trouvez pas votre réponse ?
          </h3>
          <p className="max-w-2xl mx-auto mb-8 text-lg text-blue-100">
            Notre équipe d'experts est disponible 7j/7 pour répondre à toutes vos questions 
            et vous accompagner dans votre projet de digitalisation scolaire.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              onClick={scrollToContact}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 font-bold text-blue-600 transition-all duration-300 bg-white shadow-2xl rounded-xl hover:shadow-3xl"
            >
              💬 Contactez notre équipe
            </motion.button>
            <motion.a
              href="tel:+25377657470"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 font-bold text-white transition-all duration-300 border-2 border-white rounded-xl hover:bg-white hover:text-blue-600"
            >
              📞 Appelez-nous maintenant
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Contact Section Component
function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Votre message a été envoyé avec succès! Nous vous répondrons sous 24h.'
        });
        
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          message: ''
        });
      } else {
        setSubmitStatus({
          type: 'error',
          message: result.error || 'Erreur lors de l\'envoi du message.'
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'Erreur de connexion. Veuillez réessayer.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900"
      id="contact"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 rounded-full right-1/4 w-96 h-96 bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 rounded-full left-1/4 w-96 h-96 bg-purple-500/10 blur-3xl" />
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
            className="inline-flex items-center px-4 py-2 mb-6 space-x-2 rounded-full bg-white/10 backdrop-blur-sm"
          >
            <span className="text-2xl">📧</span>
            <span className="text-sm font-semibold text-blue-200">
              Contactez-nous
            </span>
          </motion.div>
          
          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Prêt à transformer
            <span className="block mt-2 text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
              votre école ?
            </span>
          </h2>
          
          <p className="max-w-3xl mx-auto text-xl text-blue-100">
            Contactez notre équipe d'experts pour découvrir comment ScolApp peut 
            révolutionner la gestion de votre établissement
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="mb-8 text-2xl font-bold text-white">
              Parlons de votre projet
            </h3>
            
            <div className="mb-8 space-y-6">
              {CONTACT_INFO.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link || '#'}
                  target={info.link?.startsWith('http') ? '_blank' : '_self'}
                  rel={info.link?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-center p-4 space-x-4 transition-all duration-300 border cursor-pointer bg-white/5 backdrop-blur-sm rounded-xl border-white/10 hover:bg-white/10 group"
                >
                  <div className="text-3xl transition-transform duration-300 group-hover:scale-110">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white transition-colors duration-300 group-hover:text-blue-200">
                      {info.title}
                    </h4>
                    <p className="text-blue-200 transition-colors duration-300 group-hover:text-white">
                      {info.content}
                    </p>
                    {info.action && (
                      <span className="text-sm text-blue-300 transition-colors duration-300 group-hover:text-blue-100">
                        {info.action} →
                      </span>
                    )}
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex space-x-4"
            >
              {['📘', '📧', '💼', '📱'].map((icon, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center w-12 h-12 text-xl transition-all duration-300 border cursor-pointer bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 border-white/20"
                >
                  {icon}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-8 border bg-white/10 backdrop-blur-lg rounded-2xl border-white/20"
          >
            <h3 className="mb-6 text-2xl font-bold text-white">
              Demandez votre démo gratuite
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <label className="block mb-2 text-sm font-medium text-blue-200">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 text-white placeholder-blue-300 transition-all duration-300 border bg-white/10 border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:opacity-50"
                    placeholder="Votre nom"
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <label className="block mb-2 text-sm font-medium text-blue-200">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 text-white placeholder-blue-300 transition-all duration-300 border bg-white/10 border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:opacity-50"
                    placeholder="votre@email.com"
                  />
                </motion.div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <label className="block mb-2 text-sm font-medium text-blue-200">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 text-white placeholder-blue-300 transition-all duration-300 border bg-white/10 border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:opacity-50"
                    placeholder="+253 XX XX XX XX"
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                >
                  <label className="block mb-2 text-sm font-medium text-blue-200">
                    Établissement
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 text-white placeholder-blue-300 transition-all duration-300 border bg-white/10 border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:opacity-50"
                    placeholder="Nom de votre école"
                  />
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.5, delay: 1.0 }}
              >
                <label className="block mb-2 text-sm font-medium text-blue-200">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 text-white placeholder-blue-300 transition-all duration-300 border resize-none bg-white/10 border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:opacity-50"
                  placeholder="Parlez-nous de vos besoins et de votre projet..."
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="flex items-start space-x-3"
              >
                <input
                  type="checkbox"
                  id="privacy"
                  disabled={isSubmitting}
                  className="w-4 h-4 mt-1 text-blue-600 border rounded bg-white/10 border-white/20 focus:ring-blue-500 focus:ring-2 disabled:opacity-50"
                />
                <label htmlFor="privacy" className="text-sm text-blue-200">
                  J'accepte que mes données soient utilisées pour me recontacter concernant ma demande. 
                  <a href="#" className="ml-1 text-blue-400 underline hover:text-blue-300">
                    Politique de confidentialité
                  </a>
                </label>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                whileHover={{ scale: isSubmitting ? 1 : 1.02, y: isSubmitting ? 0 : -2 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 px-6 rounded-xl font-semibold shadow-2xl transition-all duration-300 ${
                  isSubmitting
                    ? 'bg-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 hover:shadow-blue-500/25'
                } text-white`}
              >
                <span className="flex items-center justify-center space-x-2">
                  {isSubmitting ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <span>Envoyer ma demande</span>
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                      >
                        →
                      </motion.span>
                    </>
                  )}
                </span>
              </motion.button>
            </form>

            {/* Status Message */}
            {submitStatus.type && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-6 p-4 rounded-xl border ${
                  submitStatus.type === 'success'
                    ? 'bg-green-500/10 border-green-400/20 text-green-400'
                    : 'bg-red-500/10 border-red-400/20 text-red-400'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span>{submitStatus.type === 'success' ? '✓' : '✗'}</span>
                  <span className="text-sm font-medium">{submitStatus.message}</span>
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
              className="p-4 mt-6 border bg-green-500/10 border-green-400/20 rounded-xl"
            >
              <div className="flex items-center space-x-2 text-green-400">
                <span>✓</span>
                <span className="text-sm font-medium">
                  Réponse garantie sous 24h • Démo personnalisée • Sans engagement
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Main Export Component
export default function FAQContactSections() {
  return (
    <>
      <FAQSection />
      <ContactSection />
    </>
  );
}