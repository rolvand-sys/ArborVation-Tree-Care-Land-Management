import type {
  CmsDensityOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const AV_GOOGLE_PROFILE_URL = 'https://share.google/gVtg7KMOKA4xJm7cl';
export const AV_FACEBOOK_URL = 'https://www.facebook.com/ArborVationLLC/';
export const AV_INSTAGRAM_URL = 'https://www.instagram.com/arborvationtree/';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: '6.0.0',
  updatedAt: '2026-12-31T17:00:00.000Z',
  theme: {
    primaryColor: '#27573D',
    primaryDarkColor: '#1C422E',
    accentColor: '#EFE8D3',
    lightGreenColor: '#7BA87F',
    darkSurfaceColor: '#142B1F',
    darkCardColor: '#1F3E2D',
  },
  business: {
    businessName: 'ArborVation Tree Care & Land Management',
    shortName: 'ArborVation',
    brandMonogram: 'AV',
    ownerName: 'Scott & Krissa Arend',
    assistantName: 'Allison',
    primaryKeyword: {
      en: 'Tree Care, Removal & Land Clearing in Green Cove Springs & Jacksonville, FL',
      es: 'Cuidado de Árboles, Tala y Limpieza en Green Cove Springs y Jacksonville, FL',
    },
    cityState: '5904 County Rd 209 S, Green Cove Springs, FL 32043',
    serviceArea:
      'Green Cove Springs, Orange Park & Jacksonville · Northeast Florida',
    serviceCities: [
      'Green Cove Springs, FL',
      'Orange Park, FL',
      'Fleming Island, FL',
      'Jacksonville, FL',
      'Ponte Vedra, FL',
      'Ponte Vedra Beach, FL',
      'St. Augustine, FL',
      'Atlantic Beach, FL',
      'Neptune Beach, FL',
      'Jacksonville Beach, FL',
      'Gainesville, FL',
      'Clay County, FL',
      'Duval County, FL',
      'St. Johns County, FL',
      'Nassau County, FL',
    ],
    phone: '(904) 521-3127',
    phoneHref: 'tel:+19045213127',
    email: 'info@arborvation.com',
    operatingHours: {
      en: 'Mon–Fri 8:00 AM – 5:00 PM · Sat–Sun 9:00 AM – 5:00 PM',
      es: 'Lun–Vie 8:00 AM – 5:00 PM · Sáb–Dom 9:00 AM – 5:00 PM',
    },
    googleRating: 5.0,
    googleReviewCount: 0,
    googleRatingLabel: {
      en: 'Google Business · Facebook · Instagram',
      es: 'Google Business · Facebook · Instagram',
    },
    logoUrl: '/assets/arborvation/logo.png',
    heroImageUrl: '/assets/arborvation/01.jpg',
    assistantAvatarUrl: '/assets/arborvation/allison-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.15,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre / Yard',
        labelEs: '1/4 de Acre / Lote',
        subtitleEn: 'Precision crane tree removal, canopy pruning & residential yard opening',
        subtitleEs: 'Tala técnica con grúa, poda sanitaria y apertura residencial',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Selective underbrush mulching preserving coastal live oaks & pines',
        subtitleEs: 'Triturado selectivo protegiendo robles vivos y pinos sanos',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full-acre clearing, horizontal wood grinding & build-ready grading',
        subtitleEs: 'Acre completo de desmonte, trituración y nivelación base',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Multi-acre residential tracts, TimberPro felling & root grubbing',
        subtitleEs: 'Lotes amplios, volteo mecanizado TimberPro y desraíce',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres (Commercial)',
        labelEs: '5+ Acres (Comercial)',
        subtitleEn: 'Commercial tracts, ROW corridors & developments · 15% volume savings',
        subtitleEs: 'Desarrollos comerciales y derechos de vía · 15% de ahorro',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush, Palmetto & Selective Trim',
        labelEs: 'Palmetto, Maleza Ligera y Poda Selectiva',
        descriptionEn: 'Saw palmetto, overgrown yard brush, small saplings & selective canopy cleanup.',
        descriptionEs: 'Palmito enano, maleza ligera, renuevos y limpieza bajo copa.',
        fixedRates: {
          '0.25': [1100, 1500],
          '0.50': [1400, 1850],
          '1.00': [1850, 2400],
          '2.00': [3300, 4300],
        },
        perAcreRange: [1550, 2050],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Pine, Oak Understory & Tree Work',
        labelEs: 'Arboleda Media y Tala Técnica',
        descriptionEn: 'Dense Florida pines, oak limbs over structures, grapple hauling & forestry mulching.',
        descriptionEs: 'Pinar denso, ramas sobre techos, acarreo con pinza y triturado forestal.',
        fixedRates: {
          '0.25': [1500, 2000],
          '0.50': [1900, 2500],
          '1.00': [2500, 3300],
          '2.00': [4500, 5900],
        },
        perAcreRange: [2100, 2750],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Crane Takedowns & Grubbing',
        labelEs: 'Monte Pesado, Grúa Articulada y Desraíce',
        descriptionEn: 'Mature hazardous trees, TimberPro tracked feller-bunching, 850hp whole-tree chipping & bulldozing.',
        descriptionEs: 'Árboles de gran porte, volteo TimberPro, astillado 850hp y bulldozer.',
        fixedRates: {
          '0.25': [1950, 2600],
          '0.50': [2450, 3250],
          '1.00': [3200, 4250],
          '2.00': [5950, 7800],
        },
        perAcreRange: [2800, 3750],
      },
    ],
    addons: [
      {
        id: 'crane-removal',
        icon: 'wrench',
        price: 850,
        labelEn: 'Grapple-Saw Crane Tree Takedown',
        labelEs: 'Tala con Grúa Articulada Grapple-Saw',
        descriptionEn: '100 SPJ PM remote crane sectioning for large oaks or pines near roofs & pools.',
        descriptionEs: 'Seccionado seguro con grúa remota 100 SPJ PM cerca de viviendas.',
      },
      {
        id: 'stump-grinding',
        icon: 'disc',
        price: 550,
        labelEn: 'Stump Grinding & Surface Root Cleanup',
        labelEs: 'Destoconado y Limpieza de Raíces',
        descriptionEn: 'Deep below-grade stump grinding, chip clearing & backfill ready for sod.',
        descriptionEs: 'Trituración profunda de tocones y nivelado listo para césped.',
      },
      {
        id: 'chipping-haul',
        icon: 'truck',
        price: 750,
        labelEn: 'Whole-Tree Chipping & Grapple Haul-Off',
        labelEs: 'Astillado Completo y Retiro en Volteo',
        descriptionEn: 'Bandit 3090T high-output chipping & ArborVation dump-trailer debris removal.',
        descriptionEs: 'Procesamiento con astilladora Bandit 3090T y retiro de biomasa.',
      },
      {
        id: 'grading-demo',
        icon: 'shovel',
        price: 900,
        labelEn: 'Dozer Site Prep, Grading & Demolition',
        labelEs: 'Nivelación con Bulldozer y Demolición',
        descriptionEn: 'CAT D6T dozer & excavator soil grading, retention shaping & structure teardown.',
        descriptionEs: 'Conformación de terreno con CAT D6T, excavación y demolición.',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Tree Care & Land Clearing · Green Cove Springs, Orange Park & Jacksonville, FL',
        es: 'Cuidado de Árboles y Limpieza · Green Cove Springs, Orange Park y Jacksonville, FL',
      },
      licensedLabel: {
        en: 'Tree Removal · Grapple-Saw Crane · Stump Grinding',
        es: 'Tala Segura · Grúa Articulada · Destoconado',
      },
      spanishBadge: {
        en: 'Serving Clay, Duval, St. Johns & Nassau Counties',
        es: 'Cobertura en Clay, Duval, St. Johns y Nassau',
      },
      subheadline: {
        en: 'Commercial and residential tree service, hazardous oak removal, stump grinding, forestry mulching, and heavy land clearing serving Green Cove Springs, Orange Park, Fleming Island, Jacksonville, Ponte Vedra, and St. Augustine, FL.',
        es: 'Servicio residencial y comercial de poda y tala de árboles con grúa, destoconado, triturado forestal y desmonte de terrenos en Green Cove Springs, Orange Park, Fleming Island, Jacksonville, Ponte Vedra y St. Augustine, FL.',
      },
      ctaEstimate: {
        en: 'Instant Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Now',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'First Coast Service Area',
        es: 'Área de Cobertura en Florida',
      },
      formTitle: {
        en: 'Request Your Free Tree or Land Estimate',
        es: 'Solicita Tu Cotización Gratis en Florida',
      },
      formSubtitle: {
        en: 'Share your Green Cove Springs, Jacksonville, or Orange Park property details—Scott, Michael & our crew respond fast.',
        es: 'Comparte los detalles de tu propiedad en Green Cove Springs, Jacksonville u Orange Park y te respondemos rápido.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Transparent Pricing · Preliminary Ballpark',
        es: 'Estimador Transparente · Referencia Preliminar',
      },
      title: {
        en: 'Instant Land Clearing & Tree Care Estimator',
        es: 'Calcula Tu Proyecto Forestal al Instante',
      },
      subtitle: {
        en: 'Enter any acreage size, select brush or timber density, and add grapple-saw crane takedowns, stump grinding, chipping, or grading. 15% volume savings apply at 5+ acres.',
        es: 'Ingresa la superficie de tu predio, selecciona la densidad vegetal y suma grúa forestal, destoconado, astillado o nivelación. 15% de descuento desde 5 acres.',
      },
      bulkDiscountBadge: {
        en: '15% Volume Discount Applied (5+ Acres)',
        es: '15% de Descuento por Volumen Aplicado',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures include equipment mobilization. Final pricing is confirmed during an on-site evaluation based on canopy access, tree size, terrain, and debris hauling.',
        es: 'Cifras preliminares con movilización incluida. Confirmamos el precio final gratis en sitio según acceso, tamaño del arbolado, topografía y acarreo.',
      },
      lockFormTitle: {
        en: 'Lock Estimate & Book On-Site Walk-Through',
        es: 'Fija Tu Estimado y Agenda Visita en Sitio',
      },
      lockFormSubtitle: {
        en: 'Send your property specifications directly to ArborVation Tree Care & Land Management.',
        es: 'Envía los detalles de tu propiedad directamente a ArborVation Tree Care & Land Management.',
      },
    },
    calendar: {
      kicker: {
        en: 'Live Walk-Through Calendar · Mon–Fri 8–5 · Sat–Sun 9–5',
        es: 'Agenda en Vivo · Lun–Vie 8–5 · Sáb–Dom 9–5',
      },
      title: {
        en: 'Schedule Your On-Site Evaluation',
        es: 'Agenda Tu Evaluación en Sitio',
      },
      subtitle: {
        en: 'Reserve an open weekday walk-through window across Northeast Florida or call (904) 521-3127 for weekend consultations and storm emergencies.',
        es: 'Reserva un horario disponible entre semana en el noreste de Florida o llama al (904) 521-3127 para citas de fin de semana y emergencias por tormentas.',
      },
    },
    services: {
      kicker: {
        en: 'Arboriculture · Crane Removal · Land Clearing · Grinding',
        es: 'Arboricultura · Tala con Grúa · Desmonte · Triturado',
      },
      title: {
        en: 'Complete Tree Care & Land Management Services',
        es: 'Servicios Integrales de Árboles y Terrenos',
      },
      subtitle: {
        en: 'From surgical 100 SPJ PM grapple-saw crane removals in tight Jacksonville neighborhoods to multi-acre TimberPro clearing, whole-tree chipping, and CAT dozer grading.',
        es: 'Desde talas quirúrgicas con grúa articulada junto a viviendas hasta desmonte comercial con maquinaria TimberPro, astilladora Bandit de 850 hp y nivelación CAT.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Northeast Florida Field Work · 12 Verified Photos',
        es: 'Trabajo Real en Campo · 12 Fotos Publicadas',
      },
      title: {
        en: 'ArborVation in Action Across the First Coast',
        es: 'ArborVation en Acción por el Noreste de Florida',
      },
      subtitle: {
        en: 'Real published jobsite photography from Green Cove Springs, Jacksonville, UNF, and waterfront residential estates—featuring our grapple-saw crane, TimberPro, Bandit 3090T, and CAT fleet.',
        es: 'Fotografías reales de proyectos en Green Cove Springs, Jacksonville y propiedades costeras con nuestra grúa articulada, TimberPro, Bandit 3090T y flota CAT.',
      },
    },
    reviews: {
      kicker: {
        en: 'Verified Client Testimonials · Northeast Florida',
        es: 'Testimonios Verificados · Noreste de Florida',
      },
      title: {
        en: 'What Property Owners Say About ArborVation',
        es: 'Lo Que Dicen Nuestros Clientes en Florida',
      },
      subtitle: {
        en: 'Real feedback from homeowners and property managers in Green Cove Springs, Orange Park, Jacksonville, and St. Johns County who trust Scott, Michael, and the ArborVation crew.',
        es: 'Opiniones reales de propietarios y administradores en Green Cove Springs, Orange Park, Jacksonville y St. Johns que confían en Scott, Michael y nuestro equipo.',
      },
      leaveReviewNote: {
        en: 'Follow & connect with ArborVation on Google Business, Facebook & Instagram',
        es: 'Conecta con ArborVation en Google Business, Facebook e Instagram',
      },
    },
    faq: {
      kicker: {
        en: 'Clear Answers Before Equipment Rolls',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Frequently Asked Questions',
        es: 'Dudas Comunes Sobre Nuestro Servicio',
      },
      subtitle: {
        en: 'Grapple-saw crane safety, stump grinding, commercial land clearing vs. forestry mulching, storm clean-up, and cities served.',
        es: 'Seguridad con grúa articulada, destoconado, diferencia entre desmonte y triturado forestal, tormentas y cobertura en Florida.',
      },
    },
    footer: {
      tagline: {
        en: 'Commercial & residential tree care, grapple-saw crane removals, stump grinding, horizontal wood grinding, and heavy land clearing headquartered in Green Cove Springs, serving Orange Park, Jacksonville, Ponte Vedra & St. Augustine, FL.',
        es: 'Cuidado comercial y residencial de árboles, tala con grúa articulada, destoconado, molienda forestal y limpieza de terrenos desde Green Cove Springs para Orange Park, Jacksonville, Ponte Vedra y St. Augustine, FL.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        'Hi! I’m Allison with ArborVation Tree Care & Land Management in Green Cove Springs, FL. Need crane tree removal, stump grinding, land clearing, or storm cleanup in Jacksonville or Orange Park? Ask for a ballpark or let’s book your free site walk-through!',
      welcomeEs:
        '¡Hola! Soy Allison de ArborVation Tree Care & Land Management en Green Cove Springs, FL. ¿Necesitas tala de árboles con grúa, destoconado, limpieza de terrenos o poda en Jacksonville u Orange Park? ¡Pregúntame o agendamos tu visita!',
      extraInstructions:
        'ArborVation Tree Care & Land Management (ArborVation, LLC) is headquartered at 5904 County Rd 209 S, Green Cove Springs, FL 32043, owned/operated by Scott & Krissa Arend with estimator Michael Guillotte. Phone: (904) 521-3127. Email: info@arborvation.com. Operating Hours: Mon–Fri 8:00 AM – 5:00 PM, Sat–Sun 9:00 AM – 5:00 PM (Eastern Time). Service Area: Green Cove Springs, Orange Park, Fleming Island, Jacksonville, Ponte Vedra, Ponte Vedra Beach, St. Augustine, Atlantic Beach, Neptune Beach, Jacksonville Beach, Gainesville, plus Clay, Duval, St. Johns & Nassau Counties. Fleet & Services: 100 SPJ PM grapple-saw crane truck, TimberPro tracked feller-buncher, 850hp Bandit 3090T whole-tree chipper, Bandit horizontal grinder, CAT D6T dozer, CAT excavators, John Deere feller-buncher, tree care/trimming, stump grinding, forestry mulching, site prep, demolition & hurricane storm cleanup. Verified Links: Google Business (https://share.google/gVtg7KMOKA4xJm7cl), Facebook (https://www.facebook.com/ArborVationLLC/), Instagram (https://www.instagram.com/arborvationtree/). CRITICAL RULE: NEVER mention or link to arborvation.com or any old external website domain—only share Google Business, Facebook, or Instagram links.',
    },
  },
  services: [
    {
      id: 'tree-removal-crane',
      number: '01',
      icon: 'trees',
      titleEn: 'Grapple-Saw Crane & Hazardous Tree Removal',
      titleEs: 'Tala de Árboles con Grúa Articulada Grapple-Saw',
      summaryEn:
        'Remote-controlled 100 SPJ PM grapple-saw crane takedowns safely lift towering live oaks, water oaks, and slash pines cleanly over roofs, pools, power lines, and tight yards without heavy lawn impact.',
      summaryEs:
        'Nuestra grúa articulada con sierra remota 100 SPJ PM desmonta robles y pinos peligrosos por secciones sobre techos, albercas y cercas sin dañar tu jardín.',
      highlightsEn: [
        'Low-impact crane reach over homes & tight spaces',
        'Massive oak, sycamore & pine hazard removals',
        'Clean grapple-truck log & brush haul-off',
      ],
      highlightsEs: [
        'Alcance sobre viviendas sin riesgo ni impacto al césped',
        'Retiro seguro de robles maduros, sicómoros y pinos',
        'Recolección limpia con camiones grúa propios',
      ],
    },
    {
      id: 'tree-care-trimming',
      number: '02',
      icon: 'shield',
      titleEn: 'Tree Care, Canopy Pruning & Moss Shaping',
      titleEs: 'Cuidado Arbóreo, Poda de Copa y Mantenimiento',
      summaryEn:
        'Health-focused crown thinning, deadwood removal, structural oak pruning, roof clearance, and wind-sail reduction tailored for Northeast Florida coastal storms and live oak estates.',
      summaryEs:
        'Aclareo técnico de copas, retiro de ramas secas, despeje de techos y reducción de carga eólica adaptada a tormentas costeras del noreste de Florida.',
      highlightsEn: [
        'Structural crown lifting & roof clearance',
        'Deadwood, storm-split limb & weight reduction',
        'HOA, residential & waterfront estate care',
      ],
      highlightsEs: [
        'Elevación estructural de copa y despeje de cubiertas',
        'Eliminación de ramas muertas o con riesgo de caída',
        'Mantenimiento residencial, comercial y en condominios',
      ],
    },
    {
      id: 'land-clearing',
      number: '03',
      icon: 'layers',
      titleEn: 'Commercial & Residential Land Clearing',
      titleEs: 'Desmonte y Limpieza Comercial y Residencial',
      summaryEn:
        'Heavy-iron TimberPro tracked feller-bunchers, John Deere harvesters, and CAT excavators clearing residential homesites, commercial developments, highway corridors, and multi-acre Florida pine tracts.',
      summaryEs: 'Maquinaria pesada TimberPro, John Deere y excavadoras CAT para desmontar lotes habitacionales, desarrollos comerciales y derechos de vía en Florida.',
      highlightsEn: [
        'Selective waterfront clearing & corridor opening',
        'Root raking, grubbing & clean lot leveling',
        'Tracked TimberPro carriers built for wet FL soils',
      ],
      highlightsEs: [
        'Limpieza selectiva junto al agua y apertura de lotes',
        'Desraíce profundo y preparación completa del terreno',
        'Equipos sobre orugas ideales para suelos húmedos de FL',
      ],
    },
    {
      id: 'forestry-mulching',
      number: '04',
      icon: 'wheat',
      titleEn: 'Forestry Mulching & Whole-Tree Chipping',
      titleEs: 'Triturado Forestal y Astillado de Árbol Completa',
      summaryEn:
        '850hp Bandit 3090T tracked whole-tree chipper and high-capacity horizontal grinders convert cleared timber, palmetto, and slash piles cleanly into reusable wood mulch with zero open burning.',
      summaryEs:
        'Astilladora Bandit 3090T de 850 hp y molinos horizontales convierten troncos, palmito y maleza en mantillo limpio sin quemas a cielo abierto.',
      highlightsEn: [
        '850hp Bandit 3090T high-production chipping',
        'Zero-burn horizontal grinding & mulch conversion',
        'Preserves desired specimen oaks while clearing brush',
      ],
      highlightsEs: [
        'Astilladora Bandit 3090T de altísimo rendimiento',
        'Molienda horizontal limpia sin permisos de quema',
        'Conserva árboles sanos limpiando todo el sotobosque',
      ],
    },
    {
      id: 'stump-grinding',
      number: '05',
      icon: 'disc',
      titleEn: 'Stump Grinding & Root Extraction',
      titleEs: 'Destoconado y Extracción de Raíces',
      summaryEn:
        'Thorough below-grade stump grinding and surface-root cleanup after removals—leaving level, obstacle-free ground ready for fresh sod, driveways, patios, or new construction.',
      summaryEs:
        'Trituración profunda de tocones y raíces superficiales tras la tala, dejando el suelo parejo y listo para césped nuevo, adoquín o construcción.',
      highlightsEn: [
        'Deep grinding of massive hardwood & pine stumps',
        'Surface root chasing & mulch cleanup included',
        'Reclaim lawn, driveway & pool construction space',
      ],
      highlightsEs: [
        'Molienda profunda de tocones grandes de roble y pino',
        'Limpieza de raíces superficiales y viruta excedente',
        'Recupera espacio útil para jardín o acceso vehicular',
      ],
    },
    {
      id: 'grading-storm',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Site Prep, Demolition & Storm Clean-Up',
      titleEs: 'Nivelación, Demolición y Emergencias por Tormenta',
      summaryEn:
        'CAT D6T bulldozing, dirt grading, old structure demolition, and priority hurricane and storm debris clean-up across Clay, Duval, St. Johns, and Nassau Counties.',
      summaryEs:
        'Nivelación con bulldozer CAT D6T, preparación de terreno, demolición ligera y respuesta prioritaria ante huracanes y tormentas en todo el noreste de Florida.',
      highlightsEn: [
        'Rapid storm & hurricane fallen tree response',
        'CAT dozer & excavator site grading & fill prep',
        'Selective teardown & heavy debris hauling',
      ],
      highlightsEs: [
        'Despeje rápido de árboles caídos tras tormentas',
        'Conformación de plataformas y nivelación con CAT D6T',
        'Demolición selectiva y acarreo de escombro pesado',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'av-live-oak-crane',
      url: '/assets/arborvation/01.jpg',
      titleEn: 'Live Oak Care & Dual Crane Rig Setup',
      titleEs: 'Cuidado de Roble Vivo con Doble Grúa',
      locationEn: 'Jacksonville / Ponte Vedra, FL',
      locationEs: 'Jacksonville / Ponte Vedra, FL',
      captionEn:
        'Our grapple-saw crane truck and ArborVation haul rig positioned cleanly on manicured residential grounds beneath towering Spanish moss live oaks.',
      captionEs:
        'Nuestra grúa articulada y camión de carga ubicados con cuidado junto a un roble centenario con musgo español en residencia de Florida.',
    },
    {
      id: 'av-100spj-crane-drive',
      url: '/assets/arborvation/02.jpg',
      titleEn: '100 SPJ PM Grapple-Saw Crane in Residential Driveway',
      titleEs: 'Grúa 100 SPJ PM en Acceso Residencial',
      locationEn: 'Orange Park / Fleming Island, FL',
      locationEs: 'Orange Park / Fleming Island, FL',
      captionEn:
        'Stabilized outriggers and telescoping knuckle-boom reach for precision residential tree removals over roofs and coastal landscaping.',
      captionEs:
        'Estabilizadores desplegados y brazo articulado de largo alcance para talas precisas sobre viviendas y jardines.',
    },
    {
      id: 'av-aerial-fleet-clearing',
      url: '/assets/arborvation/03.jpg',
      titleEn: 'Aerial View: Full Commercial Clearing & Grinding Spread',
      titleEs: 'Vista Aérea: Flota Completa de Desmonte y Molienda',
      locationEn: 'Northeast Florida',
      locationEs: 'Noreste de Florida',
      captionEn:
        'John Deere wheeled feller-buncher, dual CAT excavators, Bandit horizontal grinder, and track loader clearing Florida pine acreage cleanly.',
      captionEs:
        'Volteadora John Deere, dos excavadoras CAT, molino horizontal Bandit y cargadora despejando hectáreas de pino en Florida.',
    },
    {
      id: 'av-bandit-timberpro-chip',
      url: '/assets/arborvation/04.jpg',
      titleEn: 'Whole-Tree Chipping Along Highway Corridor',
      titleEs: 'Astillado de Árbol Completo en Corredor Vial',
      locationEn: 'First Coast Corridor, FL',
      locationEs: 'Corredor Vial, FL',
      captionEn:
        'TimberPro tracked harvester feeding cleared timber straight into our high-velocity Bandit chipper for zero-haul roadside clearing.',
      captionEs:
        'Equipo TimberPro sobre orugas alimentando árboles completos directo a nuestra astilladora Bandit de alto rendimiento.',
    },
    {
      id: 'av-bandit-3090t',
      url: '/assets/arborvation/05.jpg',
      titleEn: '850HP Bandit 3090T Tracked Whole-Tree Chipper',
      titleEs: 'Astilladora Bandit 3090T de 850 HP Sobre Orugas',
      locationEn: 'Green Cove Springs, FL',
      locationEs: 'Green Cove Springs, FL',
      captionEn:
        'Flagship American-flag 850hp tracked chipper mobilizing across sandy Florida terrain to process whole trunks cleanly on site.',
      captionEs:
        'Nuestra emblemática Bandit 3090T de 850 hp sobre orugas procesando troncos completos en terrenos arenosos de Florida.',
    },
    {
      id: 'av-unf-grinding',
      url: '/assets/arborvation/06.jpg',
      titleEn: 'Commercial Site Clearing & Horizontal Grinding',
      titleEs: 'Desmonte Comercial y Molienda Horizontal',
      locationEn: 'Jacksonville, FL (UNF Project)',
      locationEs: 'Jacksonville, FL (Proyecto UNF)',
      captionEn:
        'Dual CAT hydraulic excavators feeding a high-volume horizontal wood grinder to turn cleared campus timber into clean mulch.',
      captionEs:
        'Excavadoras hidráulicas CAT alimentando nuestro molino horizontal para convertir madera desmontada en mantillo limpio.',
    },
    {
      id: 'av-waterfront-selective',
      url: '/assets/arborvation/07.jpg',
      titleEn: 'Selective Waterfront Estate Understory Clearing',
      titleEs: 'Limpieza Selectiva en Propiedad Frente al Agua',
      locationEn: 'Clay / St. Johns County, FL',
      locationEs: 'Condados Clay / St. Johns, FL',
      captionEn:
        'Thick scrub cleared selectively down to clean fine ground mulch while preserving healthy lakeside canopy and privacy views.',
      captionEs:
        'Sotobosque denso limpiado hasta dejar un piso uniforme con mantillo fino conservando los árboles maduros junto al lago.',
    },
    {
      id: 'av-timberpro-waterfront',
      url: '/assets/arborvation/08.jpg',
      titleEn: 'TimberPro Tracked Harvester on Selective Shoreline Job',
      titleEs: 'TimberPro en Desmonte Selectivo Junto al Lago',
      locationEn: 'Green Cove Springs Area, FL',
      locationEs: 'Área de Green Cove Springs, FL',
      captionEn:
        'Precision tracked feller-buncher navigating carefully between preserved hardwoods to open waterfront sightlines.',
      captionEs:
        'Maquinaria TimberPro maniobrando con precisión entre árboles conservados para abrir vista hacia la orilla.',
    },
    {
      id: 'av-cat-d6t-dozer',
      url: '/assets/arborvation/09.jpg',
      titleEn: 'CAT D6T Dozer Heavy Acreage Grading',
      titleEs: 'Nivelación Pesada con Bulldozer CAT D6T',
      locationEn: 'Northeast Florida',
      locationEs: 'Noreste de Florida',
      captionEn:
        'Finish dozer grading wide open commercial acreage to uniform build-ready contours at dusk.',
      captionEs:
        'Bulldozer CAT D6T emparejando extensas hectáreas comerciales hasta lograr un terreno listo para obra.',
    },
    {
      id: 'av-roadside-pine-row',
      url: '/assets/arborvation/10.jpg',
      titleEn: 'Roadside Right-of-Way & Tall Pine Clearing',
      titleEs: 'Desmonte de Servidumbre Vial Entre Pinos Altos',
      locationEn: 'Clay County, FL',
      locationEs: 'Condado de Clay, FL',
      captionEn:
        'TimberPro and CAT excavator widening woodland roadside corridors safely along tall pine stands.',
      captionEs:
        'TimberPro y excavadora CAT ampliando accesos y derechos de vía con total seguridad junto a pinares altos.',
    },
    {
      id: 'av-cat-excavator-grading',
      url: '/assets/arborvation/11.jpg',
      titleEn: 'ArborVation CAT Excavator Site Prep & Soil Work',
      titleEs: 'Excavadora CAT ArborVation en Preparación de Sitio',
      locationEn: 'Jacksonville / St. Johns, FL',
      locationEs: 'Jacksonville / St. Johns, FL',
      captionEn:
        'Hydraulic excavator shaping silt control, rough grade pads, and clean acreage edges beneath preserved Florida pines.',
      captionEs:
        'Excavadora hidráulica conformando pendientes, bordes y plataformas limpias bajo pinos preservados de Florida.',
    },
    {
      id: 'av-row-chipper-staging',
      url: '/assets/arborvation/12.jpg',
      titleEn: 'Highway Right-of-Way Equipment Staging & Setup',
      titleEs: 'Despliegue de Maquinaria en Corredor Vial',
      locationEn: 'Northeast Florida',
      locationEs: 'Noreste de Florida',
      captionEn:
        'Coordinated tracked carrier and whole-tree chipper setup delivering rapid high-volume clearing along busy roadways.',
      captionEs:
        'Equipo coordinado sobre orugas para limpieza rápida y limpia de grandes volúmenes junto a vialidades.',
    },
  ],
  reviews: [
    {
      id: 'av-rev-1',
      author: 'Verified Google Homeowner',
      locationEn: 'Jacksonville, FL',
      locationEs: 'Jacksonville, FL',
      serviceEn: 'Hazardous Tree Removal & Stump Grinding',
      serviceEs: 'Tala de Árboles Grandes y Destoconado',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Michael came out quickly, gave a fair estimate, and the ArborVation crew safely removed two massive 50-foot sycamore trees near our home—including complete stump grinding and spotless yard cleanup.',
      textEs:
        'Michael nos visitó rápido con un presupuesto justo y el equipo de ArborVation retiró con total seguridad dos sicómoros enormes de 50 pies cerca de nuestra casa, incluyendo destoconado completo y limpieza impecable.',
    },
    {
      id: 'av-rev-2',
      author: 'Ryan St John',
      locationEn: 'Green Cove Springs, FL',
      locationEs: 'Green Cove Springs, FL',
      serviceEn: 'Tree Care & Land Clearing',
      serviceEs: 'Cuidado Arbóreo y Limpieza',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Scott and the ArborVation team knocked it out of the park. 5-star service, communication, and finished result from start to finish.',
      textEs:
        'Scott y todo el equipo de ArborVation hicieron un trabajo espectacular. Atención, comunicación y resultado final de 5 estrellas de principio a fin.',
    },
    {
      id: 'av-rev-3',
      author: 'Eric Otradovec',
      locationEn: 'Northeast Florida',
      locationEs: 'Noreste de Florida',
      serviceEn: 'Tree Removal & Canopy Cleanup',
      serviceEs: 'Tala y Limpieza de Copa',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Outstanding tree care and clean execution. The crew handled large limbs safely around our property lines, hauled everything cleanly, and left the yard looking great.',
      textEs:
        'Excelente servicio de cuidado arbóreo y ejecución muy limpia. Manejando ramas grandes con total seguridad cerca de nuestra propiedad y dejando el terreno impecable.',
    },
    {
      id: 'av-rev-4',
      author: 'Kevin Brigham',
      locationEn: 'Clay County, FL',
      locationEs: 'Condado de Clay, FL',
      serviceEn: 'Grapple-Saw Crane Tree Removal',
      serviceEs: 'Tala con Grúa Articulada',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Professional crew, impressive grapple-saw equipment, and punctual arrival. Watching them lift heavy oak sections over our yard safely saved us stress and kept our turf intact.',
      textEs:
        'Equipo profesional, maquinaria de grúa impresionante y máxima puntualidad. Verlos retirar secciones pesadas de roble con seguridad mantuvo intacto nuestro jardín.',
    },
    {
      id: 'av-rev-5',
      author: 'Aj Gullion',
      locationEn: 'Orange Park, FL',
      locationEs: 'Orange Park, FL',
      serviceEn: 'Tree Service & Debris Hauling',
      serviceEs: 'Servicio Arbóreo y Acarreo',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Straightforward quote, fast turnaround, and thorough debris cleanup once the trees were down. Easily recommend ArborVation to anyone needing dependable tree work in Northeast Florida.',
      textEs:
        'Cotización clara, respuesta rápida y recolección minuciosa al terminar. Recomiendo ampliamente a ArborVation para cualquier trabajo de árboles en el noreste de Florida.',
    },
    {
      id: 'av-rev-6',
      author: 'Ryan M.',
      locationEn: 'St. Johns County, FL',
      locationEs: 'Condado de St. Johns, FL',
      serviceEn: 'Land Clearing & Grinding',
      serviceEs: 'Desmonte y Molienda Forestal',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Top-tier land clearing crew with real commercial iron. They cleared thick undergrowth and trees right on schedule without hidden surprises or mess left behind.',
      textEs:
        'Equipo de primer nivel con maquinaria comercial real. Limpiaron maleza densa y arbolado justo en el tiempo acordado sin sorpresas ni escombros pendientes.',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      questionEn: 'How does your 100 SPJ PM grapple-saw crane protect homes & lawns?',
      questionEs: '¿Cómo protege casas y jardines su grúa articulada 100 SPJ PM?',
      answerEn:
        'Our remote-controlled knuckle-boom grapple-saw reaches cleanly over houses, pools, screened lanais, and fences to grip, cut, and lift entire sections in one smooth motion—avoiding heavy crane mats and keeping climbers out of risky dead limbs.',
      answerEs:
        'Nuestro brazo articulado con sierra remota alcanza sobre techos, albercas y cercas para sujetar, cortar y retirar secciones completas de forma controlada, protegiendo tu jardín y estructura.',
    },
    {
      id: 'faq-2',
      questionEn: 'Do you handle both residential tree removal and multi-acre commercial land clearing?',
      questionEs: '¿Atienden tanto tala residencial como desmonte comercial de varias hectáreas?',
      answerEn:
        'Yes. We serve single-tree homeowners across Green Cove Springs, Orange Park, and Jacksonville—and also deploy TimberPro tracked feller-bunchers, 850hp Bandit chippers, horizontal grinders, and CAT excavators for multi-acre developments and right-of-way clearing.',
      answerEs:
        'Sí. Atendemos desde un solo árbol en casa hasta grandes proyectos comerciales con TimberPro, astilladora Bandit de 850 hp, molinos horizontales y excavadoras CAT.',
    },
    {
      id: 'faq-3',
      questionEn: 'Do you grind stumps and clean up all wood chips & logs after tree removal?',
      questionEs: '¿Incluyen destoconado y retiro completo de troncos y ramas?',
      answerEn:
        'Yes. Every estimate can include complete stump grinding below lawn grade plus grapple-truck log and brush haul-off, or selective wood-chip mulching if you want clean ground cover left on site.',
      answerEs:
        'Sí. Podemos incluir destoconado profundo bajo nivel de césped más recolección completa en camiones grúa propios, o bien triturado en mantillo si deseas conservar cobertura orgánica.',
    },
    {
      id: 'faq-4',
      questionEn: 'Can you clear palmetto and thick underbrush while keeping mature Live Oaks?',
      questionEs: '¿Pueden limpiar palmito y maleza baja sin dañar robles vivos maduros?',
      answerEn:
        'Absolutely. Our crews specialize in selective clearing that opens sightlines, trails, and lawns under signature Spanish-moss live oaks while grinding away invasive brush and undergrowth.',
      answerEs:
        'Por supuesto. Nos especializamos en limpieza selectiva para abrir vistas y áreas verdes bajo robles maduros sanos eliminando únicamente maleza invasiva y sotobosque.',
    },
    {
      id: 'faq-5',
      questionEn: 'Which cities & counties does ArborVation serve in Northeast Florida?',
      questionEs: '¿Qué ciudades y condados atienden en el noreste de Florida?',
      answerEn:
        'Headquartered at 5904 County Rd 209 S in Green Cove Springs, FL (32043), we serve Orange Park, Fleming Island, Jacksonville, Ponte Vedra Beach, St. Augustine, Atlantic Beach, Neptune Beach, Jacksonville Beach, Gainesville, and Clay, Duval, St. Johns & Nassau Counties.',
      answerEs:
        'Con base en 5904 County Rd 209 S, Green Cove Springs, FL 32043, cubrimos Orange Park, Fleming Island, Jacksonville, Ponte Vedra Beach, St. Augustine, las playas de Jacksonville, Gainesville y los condados Clay, Duval, St. Johns y Nassau.',
    },
    {
      id: 'faq-6',
      questionEn: 'What are your hours and how do I schedule an estimate or emergency storm clean-up?',
      questionEs: '¿Cuál es su horario y cómo agendo una evaluación o limpieza urgente?',
      answerEn:
        'We operate Mon–Fri 8:00 AM – 5:00 PM and Sat–Sun 9:00 AM – 5:00 PM. Reserve a weekday evaluation slot on our calendar, chat with Allison 24/7, or call (904) 521-3127 for weekend or urgent hurricane/storm clean-up.',
      answerEs:
        'Atendemos lunes a viernes 8:00 AM – 5:00 PM y sábados y domingos 9:00 AM – 5:00 PM. Agenda en el calendario arriba, chatea con Allison o llama al (904) 521-3127 para citas en fin de semana o emergencias.',
    },
  ],
};

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    if (!lot.isFivePlus && lot.pricingMode === 'fixed' && density.fixedRates[lot.id]) {
      anchors.push({
        acres: lot.acres,
        range: density.fixedRates[lot.id],
      });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  if (anchors.length === 0) {
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((safeAcres * density.perAcreRange[0]) / 25) * 25
    );
    const max = Math.max(min, Math.round((safeAcres * density.perAcreRange[1]) / 25) * 25);
    return [min, max];
  }

  for (const anchor of anchors) {
    if (Math.abs(safeAcres - anchor.acres) < 0.001) {
      return [anchor.range[0], anchor.range[1]];
    }
  }

  if (safeAcres < anchors[0].acres) {
    const ratio = safeAcres / anchors[0].acres;
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((anchors[0].range[0] * ratio) / 25) * 25
    );
    const max = Math.max(
      min,
      Math.round((anchors[0].range[1] * ratio) / 25) * 25
    );
    return [min, max];
  }

  const lastAnchor = anchors[anchors.length - 1];
  if (safeAcres <= lastAnchor.acres) {
    for (let i = 0; i < anchors.length - 1; i++) {
      const low = anchors[i];
      const high = anchors[i + 1];
      if (safeAcres >= low.acres && safeAcres <= high.acres) {
        const t = (safeAcres - low.acres) / Math.max(0.001, high.acres - low.acres);
        const min = Math.round((low.range[0] + t * (high.range[0] - low.range[0])) / 25) * 25;
        const max = Math.round((low.range[1] + t * (high.range[1] - low.range[1])) / 25) * 25;
        return [Math.max(pricing.minimumMobilizationFee, min), Math.max(min, max)];
      }
    }
  }

  const extraAcres = safeAcres - lastAnchor.acres;
  const minRaw = lastAnchor.range[0] + extraAcres * density.perAcreRange[0];
  const maxRaw = lastAnchor.range[1] + extraAcres * density.perAcreRange[1];
  const minRounded = Math.max(
    pricing.minimumMobilizationFee,
    Math.round(minRaw / 25) * 25
  );
  const maxRounded = Math.max(minRounded, Math.round(maxRaw / 25) * 25);
  return [minRounded, maxRounded];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));
  const density =
    pricing.densities.find((d) => d.id === densityId) ?? pricing.densities[0];

  const [baseMin, baseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const hasBulkDiscount = safeAcres >= 5 - 0.001;

  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = addonIds.reduce((sum, id) => {
    const found = pricing.addons.find((item) => item.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: hasBulkDiscount,
    isPerAcreRate: safeAcres >= 5 - 0.001,
    perAcreRange: density.perAcreRange,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const matchedLot = pricing.lotSizes.find((l) => l.id === lotSizeId);
  return calculateCustomAcreageEstimate(
    pricing,
    matchedLot?.acres ?? 1,
    densityId,
    addonIds
  );
}

export function createStarterTemplateCms(): SiteCmsData {
  const base = structuredClone(defaultSiteCms);
  base.updatedAt = new Date().toISOString();
  base.business.businessName = 'Your Tree Care & Land Co.';
  base.business.shortName = 'Your Land Co.';
  base.business.brandMonogram = 'YL';
  base.business.ownerName = 'Owner Name';
  base.business.assistantName = 'Allison';
  base.business.cityState = 'Your City, FL';
  base.business.serviceArea = 'Your County & Surrounding Region';
  base.business.serviceCities = ['Your City', 'Nearby Town', 'County Area'];
  base.business.phone = '(555) 000-0000';
  base.business.phoneHref = 'tel:+15550000000';
  base.business.email = '';
  base.business.logoUrl = '';
  base.business.heroImageUrl = '';
  base.business.assistantAvatarUrl = '';
  return base;
}
