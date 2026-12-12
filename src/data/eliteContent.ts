export type Language = 'fr' | 'en';

export type ServiceId = 'bureaux' | 'maisons' | 'chantier' | 'profondeur' | 'personnalise';
export type PlaceTypeId = 'bureau' | 'maison' | 'appartement' | 'chantier' | 'autre';

export interface ServiceItem {
  id: ServiceId;
  iconName: 'building' | 'home' | 'hardhat' | 'spray' | 'sliders';
  imageUrl: string;
  title: Record<Language, string>;
  shortDescription: Record<Language, string>;
}

export const BRAND = {
  name: 'Élite Clean Service',
  logoPath: '/assets/aistudio/image_59c78304.png',
  whatsappNumberRaw: '237677292842',
  whatsappDisplay: '677 292 842',
  phoneNumberRaw: '+237698971270',
  phoneDisplay: '698 971 270',
  address: 'Douala Bali, immeuble Pategou',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'bureaux',
    iconName: 'building',
    imageUrl: '/src/assets/images/service_office_cleaning_1796750592448.jpg',
    title: {
      fr: 'Nettoyage de bureaux et espaces professionnels',
      en: 'Office & commercial space cleaning',
    },
    shortDescription: {
      fr: 'Des locaux accueillants et impeccables pour vos équipes et vos visiteurs, en toute discrétion.',
      en: 'Welcoming, spotless workspaces for your staff and visitors, delivered discreetly.',
    },
  },
  {
    id: 'maisons',
    iconName: 'home',
    imageUrl: '/src/assets/images/service_home_cleaning_1796750592228.jpg',
    title: {
      fr: 'Entretien de maisons et appartements',
      en: 'Home & apartment upkeep',
    },
    shortDescription: {
      fr: 'Un entretien régulier ou ponctuel pour retrouver un intérieur frais, sain et agréable à vivre.',
      en: 'Regular or one-time care to keep your home fresh, healthy, and comfortable.',
    },
  },
  {
    id: 'chantier',
    iconName: 'hardhat',
    imageUrl: '/src/assets/images/service_post_construction_1796750591081.jpg',
    title: {
      fr: 'Nettoyage après chantier',
      en: 'Post-construction cleaning',
    },
    shortDescription: {
      fr: 'Élimination complète des poussières, traces de peinture et résidus pour une remise des clés sans souci.',
      en: 'Thorough removal of dust, paint marks, and debris for a smooth handover.',
    },
  },
  {
    id: 'profondeur',
    iconName: 'spray',
    imageUrl: '/src/assets/images/service_deep_steam_cleaning_1796750592652.jpg',
    title: {
      fr: 'Nettoyage en profondeur (canapés à vapeur, vitres, sols)',
      en: 'Deep cleaning (steam sofa care, windows, floors)',
    },
    shortDescription: {
      fr: 'Assainissement à la vapeur des tissus, dégraissage, lavage des vitres et remise en état des sols.',
      en: 'Steam sanitizing for upholstery, degreasing, window washing, and deep floor care.',
    },
  },
  {
    id: 'personnalise',
    iconName: 'sliders',
    imageUrl: '/src/assets/images/service_custom_cleaning_1796750592007.jpg',
    title: {
      fr: 'Services personnalisés selon vos besoins',
      en: 'Tailored cleaning services to fit your needs',
    },
    shortDescription: {
      fr: 'Une prestation sur mesure adaptée à la configuration de vos espaces et à votre emploi du temps.',
      en: 'Custom cleaning plans built around your space layout and schedule.',
    },
  },
];

export const PLACE_TYPES: { id: PlaceTypeId; label: Record<Language, string> }[] = [
  { id: 'bureau', label: { fr: 'Bureau', en: 'Office' } },
  { id: 'maison', label: { fr: 'Maison', en: 'House' } },
  { id: 'appartement', label: { fr: 'Appartement', en: 'Apartment' } },
  { id: 'chantier', label: { fr: 'Chantier', en: 'Site' } },
  { id: 'autre', label: { fr: 'Autre', en: 'Other' } },
];

export const GALLERY_PLACEHOLDERS = [
  {
    id: 'realisation-1',
    label: {
      fr: 'Bureaux & espaces professionnels',
      en: 'Offices & commercial spaces',
    },
    placeholderNote: {
      fr: 'Emplacement photo 01 — À remplacer',
      en: 'Photo slot 01 — To be replaced',
    },
    imageUrl: '',
  },
  {
    id: 'realisation-2',
    label: {
      fr: 'Nettoyage en profondeur à la vapeur',
      en: 'Steam deep cleaning',
    },
    placeholderNote: {
      fr: 'Emplacement photo 02 — À remplacer',
      en: 'Photo slot 02 — To be replaced',
    },
    imageUrl: '',
  },
  {
    id: 'realisation-3',
    label: {
      fr: 'Remise en état après chantier',
      en: 'Post-construction finish',
    },
    placeholderNote: {
      fr: 'Emplacement photo 03 — À remplacer',
      en: 'Photo slot 03 — To be replaced',
    },
    imageUrl: '',
  },
] as const;

export const TRANSLATIONS = {
  fr: {
    pageTitle: 'Élite Clean Service – Nettoyage professionnel à Douala',
    tagline: "L'excellence du nettoyage à votre service",
    footerLine: 'La propreté au niveau supérieur.',
    cityCountry: 'Douala, Cameroun',
    hoursPlaceholder: 'À compléter (ex. Lun – Sam : 08h00 – 18h00)',
    emailPlaceholder: 'À compléter (ex. contact@elitecleanservice.cm)',
    nav: [
      { label: 'Services', href: '#services' },
      { label: 'Pourquoi nous', href: '#pourquoi-nous' },
      { label: 'Réserver', href: '#reserver' },
      { label: 'Contact', href: '#contact' },
    ],
    header: {
      backToTopAria: 'Élite Clean Service – Retour en haut',
      reserveCta: 'Réserver',
      openMenuAria: 'Ouvrir le menu',
      closeMenuAria: 'Fermer le menu',
      languageLabel: 'Langue',
    },
    hero: {
      headline: 'Des espaces propres et sains, sans stress',
      subtitle:
        'Nous intervenons pour vos bureaux, maisons et espaces professionnels à Douala. Une équipe sérieuse et soignée pour un résultat impeccable dès le premier passage.',
      primaryCta: 'Demander un devis',
      secondaryCta: 'Écrire sur WhatsApp',
      quickWhatsAppMsg:
        'Bonjour Élite Clean Service, je souhaite demander un devis pour un nettoyage à Douala.',
      badges: ['Fiabilité', 'Rapidité', 'Qualité'],
      byAppointment: 'Sur rendez-vous',
      startingRateLabel: 'Tarif de départ',
      startingRateValue: 'À partir de 15 000 FCFA',
      areaLabel: 'Zone',
      areaValue: 'Douala Bali & environs',
    },
    services: {
      eyebrow: 'Nos prestations',
      heading: 'Des services pensés pour chaque espace',
      subtitle: 'Choisissez la prestation adaptée à vos locaux ou à votre domicile à Douala.',
      cardCta: 'Demander un devis pour ce service',
    },
    whyUs: {
      eyebrow: 'Nos engagements',
      heading: 'Pourquoi choisir Élite Clean Service',
      subtitle:
        'Un accompagnement sérieux, du matériel adapté et des finitions soignées à chaque visite.',
      pillars: [
        {
          index: '01',
          title: 'Équipe dynamique et qualifiée',
          description:
            'Des agents formés, ponctuels et respectueux de votre espace comme de votre tranquillité.',
        },
        {
          index: '02',
          title: 'Matériel professionnel',
          description:
            'Des équipements performants et des produits adaptés à chaque surface pour un résultat durable.',
        },
        {
          index: '03',
          title: 'Intervention rapide',
          description:
            'Une organisation réactive dans tous les quartiers de Douala selon vos disponibilités.',
        },
        {
          index: '04',
          title: 'Travail soigné et de qualité',
          description:
            'Chaque détail compte : finitions propres, contrôle attentif et respect des consignes.',
        },
      ],
    },
    pricing: {
      eyebrow: 'Tarifs transparents',
      heading: 'Un devis juste, établi après visite des lieux',
      fromLabel: 'À partir de',
      startingPrice: '15 000 FCFA',
      body: "Nos tarifs commencent à partir de 15 000 FCFA. Chaque prix dépend de la superficie et des services choisis, c'est pourquoi nous établissons votre devis après une visite des lieux.",
      offerBadge: 'Avantage client',
      offerTitle: 'Offre spéciale lancement',
      offerBody:
        'Profitez de conditions préférentielles pour votre première prestation à Douala. Contactez-nous pour connaître les modalités en cours.',
      offerCta: 'Demander les détails',
      offerWhatsAppMsg:
        'Bonjour Élite Clean Service, je souhaite connaître les détails de votre offre spéciale lancement.',
    },
    booking: {
      eyebrow: 'Réservation & devis',
      heading: 'Planifiez votre visite de devis à Douala',
      subtitle:
        "Remplissez ce formulaire en une minute. Votre demande s'ouvre directement sur WhatsApp pour une réponse rapide.",
      validationError:
        'Merci de renseigner votre nom, numéro de téléphone, quartier/adresse, date et heure souhaitée.',
      confirmTitle: 'Votre demande est prête !',
      confirmBodyPrefix: 'Merci',
      confirmBodySuffix:
        "Si WhatsApp ne s'est pas ouvert automatiquement, appuyez sur le bouton ci-dessous pour envoyer votre demande.",
      sendWhatsAppBtn: 'Envoyer sur WhatsApp',
      editBtn: 'Modifier mes informations',
      nameLabel: 'Votre nom complet',
      namePlaceholder: 'Ex. Paul Mbarga',
      phoneLabel: 'Téléphone / WhatsApp',
      phonePlaceholder: 'Ex. 677 00 00 00',
      serviceLabel: 'Type de service',
      placeTypeLabel: 'Type de lieu',
      addressLabel: 'Quartier ou adresse à Douala',
      addressPlaceholder: 'Ex. Bali, Bonapriso, Akwa, Makepe...',
      dateLabel: 'Date souhaitée',
      timeLabel: 'Heure souhaitée',
      notesLabel: 'Précisions ou notes (facultatif)',
      notesPlaceholder: 'Nombre de pièces, surface estimée, canapés ou vitres à traiter...',
      submitBtn: 'Demander une visite et un devis',
      directEyebrow: 'Contact direct',
      directHeading: "Besoin d'une réponse immédiate ?",
      directBody:
        "Appelez-nous directement pour convenir d'un passage ou poser vos questions.",
      callNowBtn: 'Appeler maintenant',
      whatsappBtnLabel: 'WhatsApp :',
      directWhatsAppMsg:
        'Bonjour Élite Clean Service, je souhaite des informations pour un nettoyage à Douala.',
      stepsHeading: 'Comment se déroule votre devis ?',
      steps: [
        'Vous envoyez votre demande en 1 minute.',
        'Nous passons évaluer la superficie et vos besoins.',
        'Vous recevez un devis clair avant toute intervention.',
      ],
      waGreeting: 'Bonjour Élite Clean Service,',
      waIntro: 'Je souhaite demander une visite et un devis :',
      waFields: {
        name: 'Nom',
        phone: 'Téléphone',
        service: 'Service',
        placeType: 'Type de lieu',
        address: 'Quartier / Adresse à Douala',
        date: 'Date souhaitée',
        time: 'Heure souhaitée',
        notes: 'Notes',
        noNotes: 'Aucune précision ajoutée',
      },
    },
    gallery: {
      eyebrow: 'Galerie',
      heading: 'Nos réalisations',
      comingSoon: 'Photos bientôt disponibles',
    },
    coverage: {
      eyebrow: "Zone d'intervention",
      heading: 'Partout à Douala',
      body: 'Nous nous déplaçons rapidement dans les différents quartiers de Douala pour vos visites de devis et prestations de nettoyage.',
      fastDispatch: 'Déplacement rapide disponible',
      addressLabel: 'Adresse',
      hoursLabel: "Horaires d'ouverture",
      emailLabel: 'E-mail',
      mapPlaceholderTag: 'Emplacement carte · À intégrer',
      mapSubtext: 'Zone centrale pour nos déplacements à Douala',
      mapFooter: 'Espace réservé pour votre carte interactive (Google Maps)',
    },
    footer: {
      navTitle: 'Navigation',
      contactTitle: 'Nous joindre',
      whatsappLabel: 'WhatsApp :',
      callLabel: 'Appel :',
      hoursLabel: 'Horaires :',
      emailLabel: 'E-mail :',
      whatsappMsg: 'Bonjour Élite Clean Service, je vous contacte depuis votre site.',
      copyrightSuffix: 'Douala, Cameroun.',
    },
    floatingWhatsApp: {
      ariaLabel: 'Écrire à Élite Clean Service sur WhatsApp',
      label: 'WhatsApp',
      msg: 'Bonjour Élite Clean Service, je souhaite obtenir des renseignements ou demander un devis à Douala.',
    },
  },
  en: {
    pageTitle: 'Élite Clean Service – Professional Cleaning in Douala',
    tagline: 'Cleaning excellence at your service',
    footerLine: 'Cleanliness at the next level.',
    cityCountry: 'Douala, Cameroon',
    hoursPlaceholder: 'To be added (e.g. Mon – Sat: 8:00 AM – 6:00 PM)',
    emailPlaceholder: 'To be added (e.g. contact@elitecleanservice.cm)',
    nav: [
      { label: 'Services', href: '#services' },
      { label: 'Why Us', href: '#pourquoi-nous' },
      { label: 'Book Now', href: '#reserver' },
      { label: 'Contact', href: '#contact' },
    ],
    header: {
      backToTopAria: 'Élite Clean Service – Back to top',
      reserveCta: 'Book Now',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
      languageLabel: 'Language',
    },
    hero: {
      headline: 'Clean, healthy spaces, without the stress',
      subtitle:
        'We clean offices, homes, and commercial spaces across Douala. A reliable, detail-oriented team for spotless results from day one.',
      primaryCta: 'Request a Quote',
      secondaryCta: 'Message on WhatsApp',
      quickWhatsAppMsg:
        'Hello Élite Clean Service, I would like to request a cleaning quote in Douala.',
      badges: ['Reliability', 'Speed', 'Quality'],
      byAppointment: 'By appointment',
      startingRateLabel: 'Starting rate',
      startingRateValue: 'From 15,000 FCFA',
      areaLabel: 'Area',
      areaValue: 'Douala Bali & surroundings',
    },
    services: {
      eyebrow: 'Our Services',
      heading: 'Tailored care for every space',
      subtitle: 'Choose the cleaning service that fits your workplace or home in Douala.',
      cardCta: 'Request a quote for this service',
    },
    whyUs: {
      eyebrow: 'Our Commitments',
      heading: 'Why choose Élite Clean Service',
      subtitle:
        'Dependable staff, professional tools, and careful attention on every visit.',
      pillars: [
        {
          index: '01',
          title: 'Dynamic & qualified team',
          description:
            'Trained, punctual cleaners who respect your space, privacy, and schedule.',
        },
        {
          index: '02',
          title: 'Professional equipment',
          description:
            'High-grade tools and surface-safe products chosen for lasting results.',
        },
        {
          index: '03',
          title: 'Fast response',
          description:
            'Prompt dispatch across Douala neighborhoods at a time that suits you.',
        },
        {
          index: '04',
          title: 'Careful, quality workmanship',
          description:
            'Every detail matters: clean finishes, thorough checks, and full adherence to your requests.',
        },
      ],
    },
    pricing: {
      eyebrow: 'Honest Pricing',
      heading: 'A fair quote after inspecting your space',
      fromLabel: 'Starting from',
      startingPrice: '15,000 FCFA',
      body: 'Our rates start from 15,000 FCFA. Every price depends on the size of your space and the services chosen, which is why we prepare your quote after a site visit.',
      offerBadge: 'Client Benefit',
      offerTitle: 'Special Launch Offer',
      offerBody:
        'Enjoy preferential launch pricing on your first cleaning service in Douala. Reach out to learn about current terms.',
      offerCta: 'Ask for details',
      offerWhatsAppMsg:
        'Hello Élite Clean Service, I would like details about your special launch offer.',
    },
    booking: {
      eyebrow: 'Booking & Quote',
      heading: 'Schedule your site visit in Douala',
      subtitle:
        'Fill in this short form in under a minute. Your request opens directly in WhatsApp for a quick reply.',
      validationError:
        'Please enter your name, phone number, neighborhood/address, preferred date, and preferred time.',
      confirmTitle: 'Your request is ready!',
      confirmBodyPrefix: 'Thank you',
      confirmBodySuffix:
        'If WhatsApp did not open automatically, tap the button below to send your request.',
      sendWhatsAppBtn: 'Send via WhatsApp',
      editBtn: 'Edit my details',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Paul Mbarga',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: 'e.g. 677 00 00 00',
      serviceLabel: 'Type of service',
      placeTypeLabel: 'Type of place',
      addressLabel: 'Neighborhood or address in Douala',
      addressPlaceholder: 'e.g. Bali, Bonapriso, Akwa, Makepe...',
      dateLabel: 'Preferred date',
      timeLabel: 'Preferred time',
      notesLabel: 'Notes or details (optional)',
      notesPlaceholder: 'Number of rooms, approximate size, sofas or windows to clean...',
      submitBtn: 'Request a visit & quote',
      directEyebrow: 'Direct Contact',
      directHeading: 'Need an immediate answer?',
      directBody: 'Call us directly to arrange a visit or ask any questions.',
      callNowBtn: 'Call now',
      whatsappBtnLabel: 'WhatsApp:',
      directWhatsAppMsg:
        'Hello Élite Clean Service, I would like information about cleaning services in Douala.',
      stepsHeading: 'How does your quote work?',
      steps: [
        'Send your request in 1 minute.',
        'We visit to assess the space and your needs.',
        'You receive a clear quote before any work begins.',
      ],
      waGreeting: 'Hello Élite Clean Service,',
      waIntro: 'I would like to request a site visit and quote:',
      waFields: {
        name: 'Name',
        phone: 'Phone',
        service: 'Service',
        placeType: 'Place type',
        address: 'Neighborhood / Address in Douala',
        date: 'Preferred date',
        time: 'Preferred time',
        notes: 'Notes',
        noNotes: 'No additional notes',
      },
    },
    gallery: {
      eyebrow: 'Gallery',
      heading: 'Our Work',
      comingSoon: 'Photos coming soon',
    },
    coverage: {
      eyebrow: 'Service Area',
      heading: 'Across Douala',
      body: 'We travel promptly across all Douala neighborhoods for site visits and cleaning appointments.',
      fastDispatch: 'Fast dispatch available',
      addressLabel: 'Address',
      hoursLabel: 'Opening hours',
      emailLabel: 'Email',
      mapPlaceholderTag: 'Map placeholder · Ready to embed',
      mapSubtext: 'Central base for our Douala dispatches',
      mapFooter: 'Reserved space for your interactive map (Google Maps)',
    },
    footer: {
      navTitle: 'Navigation',
      contactTitle: 'Contact Us',
      whatsappLabel: 'WhatsApp:',
      callLabel: 'Call:',
      hoursLabel: 'Hours:',
      emailLabel: 'Email:',
      whatsappMsg: 'Hello Élite Clean Service, I am reaching out from your website.',
      copyrightSuffix: 'Douala, Cameroon.',
    },
    floatingWhatsApp: {
      ariaLabel: 'Message Élite Clean Service on WhatsApp',
      label: 'WhatsApp',
      msg: 'Hello Élite Clean Service, I would like information or a cleaning quote in Douala.',
    },
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumberRaw}?text=${encodeURIComponent(message)}`;
}
