// ============================================
// PLATEFORME BIOGEOCHIMIQUE ENVIRONNEMENTALE
// HAITI - TypeScript Version
// ============================================

// Types et Interfaces
interface User {
  nom: string;
  prenom: string;
  telephone: string;
  departement: string;
  role?: string;
}

interface RadioBroadcast {
  url: string;
  timestamp: string;
  type: 'private' | 'public';
}

interface FeedbackItem {
  text: string;
  user: string;
  date: string;
}

interface Stats {
  lastDate: string;
  todayCount: number;
  monthCount: number;
}

interface Translations {
  [key: string]: { [key: string]: string };
}

interface ModuleContent {
  title: string;
  content: string;
}

interface Modules {
  [key: string]: ModuleContent;
}

// Variables globales avec types
let lang: string = "ht";
let currentUser: User | null = null;
let isAdminMode: boolean = false;
let adminClickCount: number = 0;

// Variables pour la radio
let mediaRecorder: MediaRecorder | null = null;
let radioChunks: Blob[] = [];
let radioBroadcasts: RadioBroadcast[] = [];

// Variables pour les timers radio
let radioTimerPrivate: number | null = null;
let radioSecondsPrivate: number = 0;
let radioTimerPublic: number | null = null;
let radioSecondsPublic: number = 0;

// Variables pour les commentaires
let feedbackList: FeedbackItem[] = [];

// 🌍 TRADUCTIONS COMPLÈTES
const translations: Translations = {
  ht: {
    // Accueil
    titleWelcome: "Byenvini",
    welcomeText: "Platfòm sa a dedye pou pwoteksyon anviwònman an ak edikasyon agrikol",
    aboutTitle: "À propos",
    aboutText: "Platfòm Syans pou Tè a pèmèt nou evalye paramèt esansyèl tankou pH ak kalite dlo ki enfliyanse dirèkteman pwodiksyon agrikòl.",
    btnStart: "S'inscrire",

    // Modal À Propos
    modalAboutTitle: "À propos de Syans pou Tè",
    modalAboutContent: "Platfòm Syans pou Tè a pèmèt nou evalye paramèt esansyèl tankou pH ak kalite dlo ki enfliyanse dirèkteman pwodiksyon agrikòl.",
    modalAboutContent2: "Li ede tou pou pi byen konprann sik eleman nitritif yo (azòt, fosfò, elatriye).",
    modalAboutContent3: "Gras a enfòmasyon sa yo, peyizan yo ka amelyore fètilite tè a epi ogmante pwodiksyon yo.",
    modalAboutContent4: "Pou pi byen konprann ak jwenn aksè nan fonksyonalite yo, tanpri enskri.",

    // Audio pour illettrés
    audioWelcome: "Byenvini nan Syans pou te. Platfòm sa a dedye pou pwoteksyon anviwònman ak edikasyon agrikòl",
    audioConnexion: "Anrejistre enfòmasyon ou yo. Non, prenon, nimewo telefòn, ak departeman",
    audioConfirmation: "Konfime enfòmasyon ou yo anvan kontinye",
    audioRoles: "Chwazi wòl ou: Peyizan, Syantis, Sitwayen, oswa Elèv",
    audioGuide: "Gid aprantisaj sou biogeochimi ak pwoteksyon anviwònman",
    audioPaysan: "Seksyon peyizan: Analiz tè, zouti agrikòl, ak previzyon klima",
    audioScientifique: "Seksyon syantis: Rechèch, analiz laboratwa, ak done syantifik",
    audioCitoyen: "Seksyon sitwayen: Nouvèl, aksyon anviwònman, ak rapò pwoblèm",
    audioDashboard: "Dashbòd prensipal: Chwazi wòl ou pou aksè kontni espesyalize",
    audioRadio: "Seksyon radyo: Anrejistre mesaj prive oswa difize enfòmasyon piblik",
    audioFinal: "Tablo final: Estatistik, kòmantè, ak opsyon dekoneksyon",
    audioMap: "Kat entèaktif Ayiti: Chwazi depatman ou sou kat la",

    // Connexion
    connexionTitle: "Anrejistre",
    labelNom: "Siyati",
    labelPrenom: "Non",
    labelTelephone: "Nimewo telefòn",
    labelDepartement: "Depatman",
    labelArrondissement: "Arondisman",

    // Confirmation
    confirmTitle: "Konfime Enfòmasyon",
    btnConfirmOk: "Wi, Enfòmasyon sa yo kòrèk",
    btnModifier: "Modifye Enfòmasyon",

    // Rôles
    rolesTitle: "Chwazi Wòl ou",
    rolesSubtitle: "Kisa ou ye?",
    rolePaysan: "Peyizan",
    rolePaysanDesc: "Pou peyizan",
    roleScientifique: "Syantifik",
    roleScientifiqueDesc: "Pou pwofesyonèl syans ak rechèch",
    roleCitoyen: "Sitwayen",
    roleCitoyenDesc: "Pou sitwayen ki enterese nan anviwonnman",
    learnTitle: "Elèv - Aprann sou Platfòm",
    learnDesc: "Si ou se elèv, ou ka aprann anpil sou byogeochimi ak pwoteksyon anviwònman.",
    btnLearn: "Gid Aprantisaj",

    // Guide
    guideTitle: "Gid Aprantisaj",
    guideBasics: "Fondamantal Biogeochimi",
    guideEnvironment: "Pwoteksyon Anviwònman",
    guideAgriculture: "Agrikilti Dirab",
    guideClimate: "Chanjman Klima",

    // Paysan
    paysSanTitle: "Seksyon Peyizan",
    paysSanLearn: "Analiz te a ",
    paysSanTools: "Lokalizasyon diferan tip te",
    paysSanMarket: "Rapo ak resous",
    paysSanWeather: "Klima ak eta ",
    paysSanPest: "Maladi",
    paysSanSoil: "similasyon ",

    // Scientifique
    sciTitle: "Seksyon Syantifik",
    sciResearch: "Rechèch ak definisyon",
    sciAnalysis: "Analiz done yo ",
    sciMonitoring:"vizyon ak siveyans",
    sciLab: "Laboratwa",
    sciPublications: "Piblika",
    sciDatabase: "Baz Dati",
    sciWater: "Tretman Dlo",

    // Citoyen
    citTitle: "Seksyon Sitwayen",
    citNews: "Nouvel",
    citEvents: "Evènman",
    citAction: "Aksyon Anviwònman",
    citResources: "Resous",
    citCommunity: "Komonote",
    citReport: "Rapòte Pwoblem",

    // Carte Haïti
    mapTitle: "Kat Interaktiv Ayiti",
    mapSelectTitle: "Chwazi Depatman Ou",
    mapInfo: "Depatman chwazi: Yo pa chwazi ankò",
    btnBackMap: "Retounen Dashbòd",

    // Thermomètre
    thermoTitle: "Simile Klima & Tèmperati",
    thermoInfo: "Ajiste tèmperati simile sou tè ou ak obsève efè klimatik.",
    btnIncrease: "+ 1°C",
    btnDecrease: "- 1°C",
    btnReset: "Resetiye",
  },
  fr: {
    // Accueil
    titleWelcome: "Bienvenue",
    welcomeText: "Plateforme scientifique dédiée à la protection environnementale et l'éducation agricole",
    aboutTitle: "À propos",
    aboutText: "La plateforme Syans pou Tè permet d'évaluer des paramètres essentiels comme le pH, les nutriments et la qualité de l'eau, qui influencent directement la production agricole.",
    btnStart: "S'inscrire",

    // Modal À Propos
    modalAboutTitle: "À propos de Syans pou Tè",
    modalAboutContent: "La plateforme Syans pou Tè permet d'évaluer des paramètres essentiels comme le pH, les nutriments et la qualité de l'eau, qui influencent directement la production agricole.",
    modalAboutContent2: "Elle aide aussi à mieux comprendre les cycles des nutriments (azote, phosphore, etc.).",
    modalAboutContent3: "Grâce à ces informations, les agriculteurs peuvent améliorer la fertilité des sols et augmenter leur production.",
    modalAboutContent4: "Pour mieux comprendre et accéder aux fonctionnalités, veuillez vous inscrire.",

    // Audio pour illettrés
    audioWelcome: "Bienvenue sur Syans pou te. Cette plateforme est dédiée à la protection environnementale et à l'éducation agricole",
    audioConnexion: "Enregistrez vos informations. Nom, prénom, numéro de téléphone et département",
    audioConfirmation: "Confirmez vos informations avant de continuer",
    audioRoles: "Choisissez votre rôle : Paysan, Scientifique, Citoyen ou Étudiant",
    audioGuide: "Guide d'apprentissage sur la biogéochimie et la protection environnementale",
    audioPaysan: "Section paysans : Analyse des sols, outils agricoles et prévisions climatiques",
    audioScientifique: "Section scientifiques : Recherche, analyses de laboratoire et données scientifiques",
    audioCitoyen: "Section citoyens : Actualités, actions environnementales et signalement de problèmes",
    audioDashboard: "Tableau de bord principal : Choisissez votre rôle pour accéder au contenu spécialisé",
    audioRadio: "Section radio : Enregistrez des messages privés ou diffusez des informations publiques",
    audioFinal: "Tableau final : Statistiques, commentaires et option de déconnexion",
    audioMap: "Carte interactive d'Haïti : Choisissez votre département sur la carte",

    // Connexion
    connexionTitle: "S'inscrire",
    labelNom: "Nom",
    labelPrenom: "Prénom",
    labelTelephone: "Numéro de téléphone",
    labelDepartement: "Département",
    labelCommune: "Commune",
    labelSection: "Section Communale",
    labelArrondissement: "Arrondissement",

    // Confirmation
    confirmTitle: "Confirmer les informations",
    btnConfirmOk: "Oui, les informations sont correctes",
    btnModifier: "Modifier les informations",

    // Rôles
    rolesTitle: "Choisissez votre rôle",
    rolesSubtitle: "Qui êtes-vous?",
    rolePaysan: "Agriculteur",
    rolePaysanDesc: "Pour les agriculteurs qui souhaitent améliorer leurs récoltes",
    roleScientifique: "Scientifique",
    roleScientifiqueDesc: "Pour les professionnels des sciences et de la recherche",
    roleCitoyen: "Citoyen",
    roleCitoyenDesc: "Pour les citoyens intéressés par l'environnement",
    learnTitle: "🎓 Étudiants - Apprendre sur la plateforme",
    learnDesc: "Si vous êtes étudiant, vous pouvez apprendre beaucoup sur la biogéochimie et la protection environnementale.",
    btnLearn: "Guide d'apprentissage",

    // Guide
    guideTitle: "Guide d'apprentissage",
    guideBasics: "Fondamentaux de la biogéochimie",
    guideEnvironment: "Protection de l'environnement",
    guideAgriculture: "Agriculture durable",
    guideClimate: "Changement climatique",

    // Paysan
    paysSanTitle: "Section Agriculteur",
    paysSanLearn: "Apprentissage",
    paysSanTools: "Outils et Ressources",
    paysSanMarket: "Marché et Vente",
    paysSanWeather: "Météo et Climat",
    paysSanPest: "Maladies et Ravageurs",
    paysSanSoil: "Analyse du sol",

    // Scientifique
    sciTitle: "Section Scientifique",
    sciResearch: "Recherche",
    sciAnalysis: "Analyse des données",
    sciMonitoring: "Surveillance",
    sciLab: "Laboratoire",
    sciPublications: "Publications",
    sciWater: "Traitement de l'eau",
    sciDatabase: "Base de données",

    // Citoyen
    citTitle: "Section Citoyens",
    citNews: "Actualités",
    citEvents: "Événements",
    citAction: "Actions Environnementales",
    citResources: "Ressources",
    citCommunity: "Communauté",
    citReport: "Signaler un problème",

    // Carte Haïti
    mapTitle: "Carte Interactive d'Haïti",
    mapSelectTitle: "Choisir Votre Département",
    mapInfo: "Département choisi: Aucun département sélectionné",
    btnBackMap: "Retour Tableau de Bord",

    // Thermomètre
    thermoTitle: "Simulation Climat & Température",
    thermoInfo: "Ajustez la température simulée sur votre terre et observez les effets climatiques.",
    btnIncrease: "+ 1°C",
    btnDecrease: "- 1°C",
    btnReset: "Réinitialiser",
  },
  en: {
    // Accueil
    titleWelcome: "Welcome",
    welcomeText: "Scientific platform dedicated to environmental protection and agricultural education",
    aboutTitle: "About",
    aboutText: "The Syans pou Tè platform allows evaluation of essential parameters such as pH, nutrients and water quality, which directly influence agricultural production.",
    btnStart: "Register",

    // Modal À Propos
    modalAboutTitle: "About Syans pou Tè",
    modalAboutContent: "The Syans pou Tè platform allows evaluation of essential parameters such as pH, nutrients and water quality, which directly influence agricultural production.",
    modalAboutContent2: "It also helps to better understand nutrient cycles (nitrogen, phosphorus, etc.).",
    modalAboutContent3: "Thanks to this information, farmers can improve soil fertility and increase their production.",
    modalAboutContent4: "To better understand and access the features, please register.",

    // Audio for illiterate users
    audioWelcome: "Welcome to Syans pou te. This platform is dedicated to environmental protection and agricultural education",
    audioConnexion: "Register your information. Name, first name, phone number and department",
    audioConfirmation: "Confirm your information before continuing",
    audioRoles: "Choose your role: Farmer, Scientist, Citizen or Student",
    audioGuide: "Learning guide on biogeochemistry and environmental protection",
    audioPaysan: "Farmers section: Soil analysis, agricultural tools and climate forecasts",
    audioScientifique: "Scientists section: Research, laboratory analysis and scientific data",
    audioCitoyen: "Citizens section: News, environmental actions and problem reporting",
    audioDashboard: "Main dashboard: Choose your role to access specialized content",
    audioRadio: "Radio section: Record private messages or broadcast public information",
    audioFinal: "Final dashboard: Statistics, comments and logout option",
    audioMap: "Interactive Haiti map: Choose your department on the map",

    // Connexion
    connexionTitle: "Register",
    labelNom: "Name",
    labelPrenom: "First Name",
    labelTelephone: "Phone Number",
    labelDepartement: "Department",
    labelCommune: "Commune",
    labelSection: "Communal Section",
    labelArrondissement: "Arrondissement",

    // Confirmation
    confirmTitle: "Confirm Information",
    btnConfirmOk: "Yes, the information is correct",
    btnModifier: "Modify Information",

    // Rôles
    rolesTitle: "Choose Your Role",
    rolesSubtitle: "Who are you?",
    rolePaysan: "Farmer",
    rolePaysanDesc: "For farmers who want to improve their crops",
    roleScientifique: "Scientist",
    roleScientifiqueDesc: "For science and research professionals",
    roleCitoyen: "Citizen",
    roleCitoyenDesc: "For citizens interested in the environment",
    learnTitle: "🎓 Students - Learn on Platform",
    learnDesc: "If you are a student, you can learn a lot about biogeochemistry and environmental protection.",
    btnLearn: "Learning Guide",

    // Guide
    guideTitle: "Learning Guide",
    guideBasics: "Biogeochemistry Fundamentals",
    guideEnvironment: "Environmental Protection",
    guideAgriculture: "Sustainable Agriculture",
    guideClimate: "Climate Change",

    // Paysan
    paysSanTitle: "Farmer Section",
    paysSanLearn: "Learning",
    paysSanTools: "Tools & Resources",
    paysSanMarket: "Market & Sales",
    paysSanWeather: "Weather & Climate",
    paysSanPest: "Diseases & Pests",
    paysSanSoil: "Soil Analysis",

    // Scientifique
    sciTitle: "Scientific Section",
    sciResearch: "Research",
    sciAnalysis: "Data Analysis",
    sciMonitoring: "Monitoring",
    sciLab: "Laboratory",
    sciPublications: "Publications",
    sciWater: "Water Treatment",
    sciDatabase: "Database",

    // Citoyen
    citTitle: "Citizen Section",
    citNews: "News",
    citEvents: "Events",
    citAction: "Environmental Actions",
    citResources: "Resources",
    citCommunity: "Community",
    citReport: "Report Problem",

    // Haiti Map
    mapTitle: "Interactive Haiti Map",
    mapSelectTitle: "Choose Your Department",
    mapInfo: "Department selected: No department selected yet",
    btnBackMap: "Back to Dashboard",

    // Thermometer
    thermoTitle: "Climate & Temperature Simulation",
    thermoInfo: "Adjust the simulated temperature on your land and observe climate effects.",
    btnIncrease: "+ 1°C",
    btnDecrease: "- 1°C",
    btnReset: "Reset",
  }
};

// 📍 DIVISIONS ADMINISTRATIVES D'HAITI
const haitiData: { [key: string]: { communes: { [key: string]: string[] } } } = {
  "Artibonite": {
    communes: {
      "Ennery": ["Ennery", "Chalyè", "Bòlo"],
      "Gona-Ives": ["Gona-Ives", "Soesèn"],
      "Grande-Saline": ["Grande-Saline", "Kalvas"],
      "Gonaïves": ["Gonaïves", "Savèn", "Veritab"]
    }
  },
  "Centre": {
    communes: {
      "Hinche": ["Hinche", "Thomond", "Belladèr"],
      "Cerca-la-Source": ["Cerca-la-Source", "Taino"],
      "Lagonav": ["Lagonav", "Anso", "Anse-à-Galets"]
    }
  },
  "Plateau Central": {
    communes: {
      "Mirebalais": ["Mirebalais", "Thomassique", "Boucan-Carré"],
      "Saut-d'Eau": ["Saut-d'Eau"]
    }
  },
  "Grand'Anse": {
    communes: {
      "Jérémie": ["Jérémie", "Abricots", "Corail"],
      "Anse-à-Veau": ["Anse-à-Veau", "Roseaux"],
      "Pestel": ["Pestel", "L'Asile"]
    }
  },
  "Nippes": {
    communes: {
      "Miragoâne": ["Miragoâne", "Petit-Trou-de-Nippes"],
      "Anse-à-Veau": ["Anse-à-Veau", "Roseaux"]
    }
  },
  "Nord": {
    communes: {
      "Cap-Haïtien": ["Cap-Haïtien", "Acul-du-Nord", "Limonade"],
      "Fort-Liberté": ["Fort-Liberté", "Terrier-Rouge"],
      "Limbé": ["Limbé", "Grande-Rivière-du-Nord"]
    }
  },
  "Nord-Est": {
    communes: {
      "Ouanaminthe": ["Ouanaminthe", "Ranquitte"],
      "Fort-Liberté": ["Fort-Liberté", "Terrier-Rouge"]
    }
  },
  "Nord-Ouest": {
    communes: {
      "Port-de-Paix": ["Port-de-Paix", "Bassin-Bleu", "Bombardopolis"],
      "Môle-St-Nicolas": ["Môle-St-Nicolas"]
    }
  },
  "Ouest": {
    communes: {
      "Port-au-Prince": ["Port-au-Prince", "Delmas", "Pétion-Ville"],
      "Tabarre": ["Tabarre"],
      "Carrefour": ["Carrefour", "Cité-Soleil"]
    }
  },
  "Sud": {
    communes: {
      "Les Cayes": ["Les Cayes", "Torbeck", "Camp-Perrin"],
      "Aquin": ["Aquin", "Chapoteau"],
      "Saint-Louis-du-Sud": ["Saint-Louis-du-Sud"]
    }
  },
  "Sud-Est": {
    communes: {
      "Jacmel": ["Jacmel", "La Vallée-de-Jacmel", "Marigot"],
      "Bainet": ["Bainet"],
      "Belle-Anse": ["Belle-Anse"]
    }
  }
};

// 🌱 DONNÉES AGRICOLES & SCIENTIFIQUES
const guideModules: Modules = {
  basics: {
    title: "Fondamantal Biogeochimi",
    content: `
      <h3>Fondamantal Biogeochimi - Nivo 1</h3>
      <p><strong>Kèske Biogeochimi?</strong> Etid siklasyon eleman kimik (karbon, nitroj, fosfor) nan:</p>
      <ul>
        <li><strong>Biosfer:</strong> Òganism vivan (plant, bèt, mikwoòb)</li>
        <li><strong>Litosfer:</strong> Tè ak piè</li>
        <li><strong>Idrosfer:</strong> Dlo dislè, rivyè, lanmè</li>
      </ul>
      <p><strong>Siklasyon Nitroj:</strong> Èr → Plant → Bèt → Tè → Èr (tankou rodigon)</p>
      <p><strong>Siklasyon Karbon:</strong> Respiraton, fotosintèz, dèkomposisyon</p>
    `
  },
  environment: {
    title: "Pwoteksyon Anviwònman",
    content: `
      <h3>Estrateji Pwoteksyon Anviwònman</h3>
      <p><strong>1. Reforestasyon:</strong> Plante pye bwa lokal, pye kòd, mango.</p>
      <p><strong>2. Drenaj Tè:</strong> Prevni erosyon ak glisman tè.</p>
      <p><strong>3. Dlo Pwòp:</strong> Filtre dlo, evite kontaminasyon, sitren dlo pli.</p>
      <p><strong>4. Aji Sustènabl:</strong> Rotasyon kiltir, fèrtilize òganik, pa gaspiye.</p>
      <p><strong>5. Enèji Natirel:</strong> Solèy, van, biogas pou redwi dépandans gaz.</p>
    `
  },
  agriculture: {
    title: "Agrikilti Dirab",
    content: `
      <h3>Teknik Agrikilti Sustènabl pou Ayiti</h3>
      <p><strong>Sistem Teras:</strong> Sou mòn, kreye nivo pou retni dlo ak tè.</p>
      <p><strong>Kompostan + Mulch:</strong> Retni imidite, ranfòse tè, redwi bezowen dlo.</p>
      <p><strong>Kò-planti:</strong> Plante pom tè ak maz (sak sab tè, sak fè dlo).</p>
      <p><strong>Entèkaltire:</strong> Varyete kiltir sou menm jaden (rekonstitye alimantasyon).</p>
      <p><strong>Prezèvasyon Zèm:</strong> Enstile plant natirel (frenpay, anbou) ki pwoteje tè.</p>
    `
  },
  climate: {
    title: "Chanjman Klima - Efè sou Ayiti",
    content: `
      <h3>Chanjman Klima ak Síkilasyon Kab</h3>
      <p><strong>Kòz:</strong> Emisiyon gaz (karbon, metan) depi faktori, machin, koperès.</p>
      <p><strong>Efè sou Ayiti:</strong></p>
      <ul>
        <li>Twopikal ki pwofon (siklòn, tanpèt tèribl)</li>
        <li>Sezon lapli echèl (secherez soti nan, inondrasyon lòt)</li>
        <li>Nivo lanmè ogmante (erosyon kòt litoral)</li>
        <li>Tèmperati ogmante (tèn agrikòl redwi)</li>
      </ul>
      <p><strong>Solisyon:</strong> Reforestasyon, energie natirel, agrikilti sustènabl.</p>
    `
  }
};

const paysanModules: Modules = {
  learning: {
    title: "Aprannisaj Peyizan",
    content: `
      <h3>Teknik Kiltivasyon Avanse</h3>
      <p><strong>Preperasyon Tè:</strong> Defone sol a 30-40cm, retire pier ak rasin vye.</p>
      <p><strong>Chwaz Kiltir:</strong> Maz, djon, fri, legim selon klima lokal.</p>
      <p><strong>Iriyasyon:</strong> Esansyèl nan sezon sèk. Sispann 1-2 jou anvan rekòlte.</p>
      <p><strong>Fètilizasyon Òganik:</strong> Enkoraj itilizasyon komine ak mamiye.</p>
      <div id="thermoContainer"></div>
    `
  },
  tools: {
    title: "Outils ak Resous",
    content: `
      <h3>Outils Pratik pou Peyizan</h3>
      <p><strong>Kalkilatris Rezilta:</strong> Estimòn pwodiksyon selon tèren.</p>
      <p><strong>Tablo Sezon:</strong> Ki kiltir plante nan ki mwa.</p>
      <p><strong>Gid Maladi:</strong> Idantifye ak trete maladi kiltir.</p>
      <p><strong>Kòde Meteo:</strong> Entèprete prepizyon tèmperati ak lapli.</p>
    `
  },
  market: {
    title: "Mache ak Vant",
    content: `
      <h3>Estrateji Mache</h3>
      <p><strong>Mache Lokal:</strong> Vant dirèk nan mache pliblik, pri kontwole.</p>
      <p><strong>Kooperativ:</strong> Alyet avèk lòt peyizan pou melyò pri.</p>
      <p><strong>Ekspòtasyon:</strong> Oportunite pou pwodiksyon kalitatif.</p>
      <p><strong>Pris Aktyèl:</strong> Suivi pri mache pa jou pou bon tan vant.</p>
    `
  },
  weather: {
    title: "Meteo ak Klima",
    content: `
      <h3>Previzyon ak Preparasyon</h3>
      <p><strong>Sezon Lapli:</strong> Mai-Jiye, Aout-Oktòb. Aprè lapli, rigarj drenaj tè.</p>
      <p><strong>Sezon Sèk:</strong> Janvye-Avril. Iriye regulye oswa itilize mulch.</p>
      <p><strong>Siklon:</strong> Prepa kontwòl ven, asire drenaj, pote rekòlta vèt.</p>
      <p><strong>Entèpretasyon Meteo:</strong> Konnen li previzyon lokal pou miltipliye rezilta.</p>
    `
  },
  pest: {
    title: "Maladi ak Antèn",
    content: `
      <h3>Kontwòl Entegre Antèn</h3>
      <p><strong>Solisyon Natirel:</strong> Epi piman, jis albèn, tisane sèn David.</p>
      <p><strong>Insektisid Òganik:</strong> Nimetrin, savon ki dèfann insèk nanmi.</p>
      <p><strong>Rotasyon Kiltir:</strong> Chanje kiltir pou rompre sik maladi.</p>
      <p><strong>Prevansyon:</strong> Kle a santé kiltir - bon iriyasyon, fètilizasyon.</p>
    `
  },
  soil: {
    title: "Analiz Tè",
    content: `
      <h3>Konprann Kalite Tè Ou</h3>
      <p><strong>Tèksti:</strong> Sab (drène vit), Limon (egzilibre), Ajil (ritni dlo). Chèche kombinazon.</p>
      <p><strong>pH Ideal:</strong> Pi kiltir preferere pH 6.0-7.0. Test ak papye pH oswa Lab.</p>
      <p><strong>Materyèl Òganik:</strong> Ajoute 2-3% chak lane pou melyò kalite tè.</p>
      <p><strong>Drenaj:</strong> Tè ki gen dlo 24h pa bon - ajoute sab oswa fè lit eleve.</p>
    `
  }
};

const scientifiqueModules: Modules = {
  research: {
    title: "Rechèch Syantifik",
    content: `
      <h3>Pwojè Rechèch Komanote</h3>
      <p><strong>Objektif:</strong> Konjini cherchè ak peyizan pou etid ka real.</p>
      <p><strong>Fòkat:</strong> Kalite tè, imak dlo, chanjman klima lokal.</p>
      <p><strong>Metod Kolaboratif:</strong> Obsèvasyon dirèk, entèvyu, tes laboratwa.</p>
      <p><strong>Kontribisyon:</strong> Bay dannotre pou rationalise pwatèk agrikòl.</p>
    `
  },
  analysis: {
    title: "Analiz Dati",
    content: `
      <h3>Metodoloji Analiz Modèn</h3>
      <p><strong>Koleksyon Doni:</strong> Mezire, dokimante, òganize nan fòmèt digital.</p>
      <p><strong>Analiz Statistik:</strong> Regrèsyon, korelasyon, test ipotèz.</p>
      <p><strong>Vizièlizasyon:</strong> Grafik, kart, tablo pou konprann resilta.</p>
      <p><strong>Diskisyon Rezilta:</strong> Entèprete konteniesk an kontèks Ayiti.</p>
    `
  },
  monitoring: {
    title: "Sivilans",
    content: `
      <h3>Sistem Sivilans Anviwònman</h3>
      <p><strong>Kalite Tè:</strong> Test pH, nitrogen, fosfor, potasyom a peryodikman.</p>
      <p><strong>Kalite Dlo:</strong> Analyiz EC, pH, kondiksyon, kontyaminan.</p>
      <p><strong>Kalite Èr:</strong> Measire tempeati, imidite, preipitasyon.</p>
      <p><strong>Freken Sivilans:</strong> Mimòm yat fwa pa lane, pi souvan si prwoblem.</p>
    `
  },
  lab: {
    title: "Laboratwa",
    content: `
      <h3>Pwotokòl Laboratwa Estanda</h3>
      <p><strong>Preparasyon Echantyon:</strong> Seche, mout, tamize pou konsistans.</p>
      <p><strong>Kalibrasyon:</strong> Verifye ekipman chak mwa avèk standad.</p>
      <p><strong>Sikirité:</strong> Etil gant, kil lab, ventilasyon bo aprè.</p>
      <p><strong>Dokumentasyon:</strong> Note tou rezilta, date, obsèvasyon.</p>
    `
  },
  publications: {
    title: "Piblika Syantifik",
    content: `
      <h3>Publikasyon ak Rapò Rechèch</h3>
      <p><strong>Rapò Eksekyetif:</strong> Rezime 2-3 paj pou dèt moun.</p>
      <p><strong>Atik Teknik:</strong> Detail metodoloji, rezilta, diskisyon.</p>
      <p><strong>Fliè Divugasyon:</strong> Simplifye rezilta pou komonote, peyizan.</p>
      <p><strong>Aksè Libr:</strong> Publikasyon disponib san frè pou tout Ayityen.</p>
    `
  },
  database: {
    title: "Baz Dati Syantifik",
    content: `
      <h3>Doni Disponibl nan Biogeo Ht</h3>
      <p><strong>Doni Topikal:</strong> Tempeati, imidite pa depatman, pa mwa.</p>
      <p><strong>Doni Agrikòl:</strong> Rendiman kiltir, prat òganik rekomande.</p>
      <p><strong>Doni Jiyografik:</strong> Kat depatman, kat risik natirel.</p>
      <p><strong>Aksè Doni:</strong> Teknisyen make donote disponib, bèlte òrganize.</p>
    `
  },
  water: {
    title: "Tretman Dlo",
    content: `
      <h3>Tretman ak Analiz Kalite Dlo</h3>
      <p><strong>Tès Kalite Dlo:</strong> pH, konduktivite, nitrat, fosfat, kontaminan.</p>
      <p><strong>Tretman Fizik:</strong> Filtrasyon, sedimantasyon, distilasyon.</p>
      <p><strong>Tretman Chimik:</strong> Klorasyon, ozonasyon, ajou chèmikal.</p>
      <p><strong>Tretman Byolojik:</strong> Bakteri pou degrade òganik, sistèm lagin.</p>
      <p><strong>Monitò Kalite:</strong> Tès regilye pou dlo potab ak irigasyon.</p>
    `
  }
};

const citoyenModules: Modules = {
  news: {
    title: "Nouvel Anviwònman",
    content: `
      <h3>Dènyè Nouvèl Anviwònman</h3>
      <p><strong>Deforestasyon:</strong> Perite te nan Masif Sel - sanve men plen defi.</p>
      <p><strong>Pòl Dlo:</strong> Alèt pale pòl Leogan, Malpas se pale dlo.</p>
      <p><strong>Chanjman Klima:</strong> Tempeati ogmante, sezon lapli destabilize.</p>
      <p><strong>Sante Komonote:</strong> Dlo kal enfeksyon, maladi kèk oswa epidemi.</p>
    `
  },
  events: {
    title: "Evènman Anviwònman",
    content: `
      <h3>Kalendriè Evènman Impotan</h3>
      <p><strong>Jou Tè (Avril 22):</strong> Selebrasyon pwoteksyon anviwònman.</p>
      <p><strong>Jou Dlo (Mar 22):</strong> Fokis sou dlo dwinkab ak drenaj.</p>
      <p><strong>Sezon Plin:</strong> Mai-Novanm - anpil atiye pwojè plantasyon.</p>
      <p><strong>Atelye Lokal:</strong> Tren komonote osizib, replantasyon, sante dlo.</p>
    `
  },
  action: {
    title: "Aksyon Anviwònman",
    content: `
      <h3>Pwoje Sosyal ak Vollontè</h3>
      <p><strong>Replantasyon Forè:</strong> Patisipe nan plantasyon mwa mà fye.</p>
      <p><strong>Netwayaj Plaj ak Rivyè:</strong> Reyini komonote pale netwaye dechè.</p>
      <p><strong>Tren Sante Dlo:</strong> Aprann itilize filtr, boyi dlo, konsèvasyon.</p>
      <p><strong>Gwoupe Civik:</strong> Fòme oswa reyini gwoupe enviwònmantal lokal.</p>
    `
  },
  resources: {
    title: "Resous Edikasyonèl",
    content: `
      <h3>Vidyo, Gid ak Dokiman</h3>
      <p><strong>Vidyo Edikasyon:</strong> Sou kompostan, plante zèb, serezve dlo.</p>
      <p><strong>Gid Imprimab:</strong> Fiy resevè sou tèk sosyal, tet anviwònman.</p>
      <p><strong>Podcast Biogeo:</strong> Entèvyu ak espe, pyonye anviwònman.</p>
      <p><strong>Lyen Enpòtan:</strong> MENFP, Ayiti Nasyonal Park, ONG anviwònman.</p>
    `
  },
  community: {
    title: "Komonote",
    content: `
      <h3>Koneksyon Sitwayen ak Òganizasyon</h3>
      <p><strong>ONG Kle:</strong> FONKOZE, SODEPA, Tèn Nouvel.</p>
      <p><strong>Gwoupe Komonote:</strong> Asosyasyon jèn, kooperativ, kosmopol.</p>
      <p><strong>Kontak Lokal:</strong> Triaj twa, mayor, sante komonote vwa.</p>
      <p><strong>Fòm Partisipasyon:</strong> Rejonn gwoupe, valonte, done sijan.</p>
    `
  },
  report: {
    title: "Rapòte Pwoblem",
    content: `
      <h3>Siynale Doenjan ak Alèt</h3>
      <p><strong>Pòl Dlo Konfamine:</strong> Foto, alizasyon, adres, telefon nodinatè.</p>
      <p><strong>Pòl Defonbeman:</strong> Siknal dachay nan komunote, konte nan kapas.</p>
      <p><strong>Maladi Sispèk:</strong> San detay, enpresyon, ki tèks asoye dlo.</p>
      <p><strong>Kontribisyon Data:</strong> Infòmasyon ouvènn sosyal Biogeo Ht.</p>
    `
  }
};

// FONCTIONS PRINCIPALES

function setLang(l: string): void {
  lang = l;
  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
  (event!.target as HTMLElement).classList.add('active');
  updateAllTexts();
}

function updateAllTexts(): void {
  const t: { [key: string]: string } = translations[lang];
  const elements: { [key: string]: string } = {
    "welcomeTitle": "titleWelcome",
    "welcomeText": "welcomeText",
    "aboutTitle": "aboutTitle",
    "aboutText": "aboutText",
    "btnStartBtn": "btnStart",
    "connexionTitle": "connexionTitle",
    "labelNom": "labelNom",
    "labelPrenom": "labelPrenom",
    "labelTelephone": "labelTelephone",
    "labelDepartement": "labelDepartement",
    "labelCommune": "labelCommune",
    "labelSection": "labelSection",
    "labelArrondissement": "labelArrondissement",
    "btnSubmitForm": "btnStart",
    "confirmTitle": "confirmTitle",
    "btnConfirmOk": "btnConfirmOk",
    "btnModifier": "btnModifier",
    "rolesTitle": "rolesTitle",
    "rolesSubtitle": "rolesSubtitle",
    "rolePaysan": "rolePaysan",
    "rolePaysanDesc": "rolePaysanDesc",
    "roleScientifique": "roleScientifique",
    "roleScientifiqueDesc": "roleScientifiqueDesc",
    "roleCitoyen": "roleCitoyen",
    "roleCitoyenDesc": "roleCitoyenDesc",
    "learnTitle": "learnTitle",
    "learnDesc": "learnDesc",
    "btnLearn": "btnLearn",
    "guideTitle": "guideTitle",
    "guideBasics": "guideBasics",
    "guideEnvironment": "guideEnvironment",
    "guideAgriculture": "guideAgriculture",
    "guideClimate": "guideClimate",
    "paySanTitle": "paysSanTitle",
    "paySanLearn": "paysSanLearn",
    "paySanTools": "paysSanTools",
    "paySanMarket": "paysSanMarket",
    "paySanWeather": "paysSanWeather",
    "paySanPest": "paysSanPest",
    "paySanSoil": "paysSanSoil",
    "sciTitle": "sciTitle",
    "sciResearch": "sciResearch",
    "sciAnalysis": "sciAnalysis",
    "sciMonitoring": "sciMonitoring",
    "sciLab": "sciLab",
    "sciWater": "sciWater",
    "sciPublications": "sciPublications",
    "sciDatabase": "sciDatabase",
    "citTitle": "citTitle",
    "citNews": "citNews",
    "citEvents": "citEvents",
    "citAction": "citAction",
    "citResources": "citResources",
    "citCommunity": "citCommunity",
    "citReport": "citReport",

    // Carte Haïti
    "mapTitle": "mapTitle",
    "mapSelectTitle": "mapSelectTitle",
    "thermoTitle": "thermoTitle",
    "thermoInfo": "thermoInfo",

    // Modal À Propos
    "modalAboutTitle": "modalAboutTitle",
    "modalAboutContentText": "modalAboutContent",
    "modalAboutContent2": "modalAboutContent2",
    "modalAboutContent3": "modalAboutContent3",
    "modalAboutContent4": "modalAboutContent4",
  };

  for (const [id, key] of Object.entries(elements)) {
    const el: HTMLElement | null = document.getElementById(id);
    if (el) el.innerText = t[key];
  }
}

function goToPage(pageId: string): void {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById(pageId)!.classList.add('active');
  if (pageId === 'page-radio') {
    renderRadioList();
  }
  window.scrollTo(0, 0);
}

function fillDepartements(): void {
  const select: HTMLSelectElement = document.getElementById('departement') as HTMLSelectElement;
  for (const dept in haitiData) {
    const option: HTMLOptionElement = document.createElement('option');
    option.value = dept;
    option.innerText = dept;
    select.appendChild(option);
  }
}

function updateCommunes(): void {
  const dept: string = (document.getElementById('departement') as HTMLSelectElement).value;
  const select: HTMLSelectElement = document.getElementById('commune') as HTMLSelectElement;
  select.innerHTML = '<option value="">-- Chwazi komyn --</option>';
  if (dept && haitiData[dept]) {
    for (const commune in haitiData[dept].communes) {
      const option: HTMLOptionElement = document.createElement('option');
      option.value = commune;
      option.innerText = commune;
      select.appendChild(option);
    }
  }
}

function updateSections(): void {
  const dept: string = (document.getElementById('departement') as HTMLSelectElement).value;
  const commune: string = (document.getElementById('commune') as HTMLSelectElement).value;
  const select: HTMLSelectElement = document.getElementById('section') as HTMLSelectElement;
  select.innerHTML = '<option value="">-- Chwazi seksyon --</option>';
  if (dept && commune && haitiData[dept].communes[commune]) {
    const sections: string[] = haitiData[dept].communes[commune];
    sections.forEach(section => {
      const option: HTMLOptionElement = document.createElement('option');
      option.value = section;
      option.innerText = section;
      select.appendChild(option);
    });
  }
}

function updateArrondissements(): void {
  const arr: HTMLSelectElement = document.getElementById('arrondissement') as HTMLSelectElement;
  arr.innerHTML = '<option value="">-- Chwazi arondisman --</option>';
  const arrs: string[] = ['Arondisman 1', 'Arondisman 2', 'Arondisman 3'];
  arrs.forEach(a => {
    const opt: HTMLOptionElement = document.createElement('option');
    opt.value = a;
    opt.innerText = a;
    arr.appendChild(opt);
  });
}

function submitConnexion(event: Event): void {
  event.preventDefault();
  currentUser = {
    nom: (document.getElementById('nom') as HTMLInputElement).value,
    prenom: (document.getElementById('prenom') as HTMLInputElement).value,
    telephone: (document.getElementById('telephone') as HTMLInputElement).value,
    departement: (document.getElementById('departement') as HTMLSelectElement).value
  };

  // Afficher le message de vérification
  const verificationMsg: HTMLElement = document.getElementById('verificationMessage')!;
  verificationMsg.classList.remove('hidden');

  // Sauvegarder en localStorage
  localStorage.setItem('syansPouTeUser', JSON.stringify(currentUser));

  // Rediriger vers le dashboard après un court délai
  setTimeout(() => {
    goToPage('page-dashboard');
  }, 1500);
}

function startVoice(inputId: string): void {
  const recognition = new ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)();
  recognition.lang = lang === 'ht' ? 'ht-HT' : (lang === 'fr' ? 'fr-FR' : 'en-US');
  recognition.onresult = function(event: any) {
    (document.getElementById(inputId) as HTMLInputElement).value = event.results[0][0].transcript;
  };
  recognition.start();
}

function selectRole(role: string): void {
  if (currentUser) {
    currentUser.role = role;
  }
  if (role === 'paysan') {
    goToPage('page-paysan');
  } else if (role === 'scientifique') {
    goToPage('page-scientifique');
  } else if (role === 'citoyen') {
    goToPage('page-citoyen');
  }
}

function openGuideModule(module: string): void {
  const content: ModuleContent = guideModules[module];
  document.getElementById('guideModuleContent')!.innerHTML = content.content;
  goToPage('page-guide-content');
}

function openPaysan(module: string): void {
  const content: ModuleContent = paysanModules[module];
  document.getElementById('paySanModuleContent')!.innerHTML = `<h2>${content.title}</h2>${content.content}`;
  goToPage('page-paysan-content');
}

function openScientifique(module: string): void {
  const content: ModuleContent = scientifiqueModules[module];
  document.getElementById('sciModuleContent')!.innerHTML = `<h2>${content.title}</h2>${content.content}`;
  goToPage('page-scientifique-content');
}

function openCitoyen(module: string): void {
  const content: ModuleContent = citoyenModules[module];
  document.getElementById('citModuleContent')!.innerHTML = `<h2>${content.title}</h2>${content.content}`;
  goToPage('page-citoyen-content');
}

document.addEventListener('click', () => {
  adminClickCount++;
  if (adminClickCount >= 3) {
    isAdminMode = true;
    adminClickCount = 0;
  }
  setTimeout(() => { adminClickCount = 0; }, 1000);
});

function toggleAdminPanel(): void {
  if (!isAdminMode) {
    alert('Aksè Restrein - Admin Only!');
    return;
  }
  const panel: HTMLElement = document.getElementById('admin-panel')!;
  panel.classList.toggle('hidden');
}

function updateLogo(): void {
  const url: string = (document.getElementById('logoUrl') as HTMLInputElement).value;
  if (url) {
    (document.getElementById('logoBig') as HTMLElement).style.backgroundImage = `url('${url}')`;
    (document.getElementById('logoBig') as HTMLElement).style.backgroundSize = 'contain';
    alert('Logo mete avèk siksè!');
  }
}

function updateBackground(): void {
  const url: string = (document.getElementById('bgImageUrl') as HTMLInputElement).value;
  if (url) {
    document.body.style.backgroundImage = `url('${url}')`;
    document.body.style.backgroundSize = 'cover';
    alert('Dèyè mete avèk siksè!');
  }
}

function saveCustomText(): void {
  const text: string = (document.getElementById('customText') as HTMLInputElement).value;
  localStorage.setItem('customText', text);
  alert('Tèks sove!');
}

function exportUserData(): void {
  if (!currentUser) {
    alert('Pa gen itilizatè anrejitre');
    return;
  }
  const dataStr: string = JSON.stringify(currentUser, null, 2);
  const dataBlob: Blob = new Blob([dataStr], {type: 'application/json'});
  const url: string = URL.createObjectURL(dataBlob);
  const link: HTMLAnchorElement = document.createElement('a');
  link.href = url;
  link.download = 'user_data.json';
  link.click();
}

// ============================================
// FONCTIONS MODAL À PROPOS
// ============================================

function showAboutModal(): void {
  const modal: HTMLElement = document.getElementById('aboutModal')!;
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden'; // Empêche le scroll du fond
}

function closeAboutModal(): void {
  const modal: HTMLElement = document.getElementById('aboutModal')!;
  modal.style.display = 'none';
  document.body.style.overflow = 'auto'; // Réactive le scroll
}

// Fermer la modal en cliquant en dehors
window.onclick = function(event: MouseEvent) {
  const modal: HTMLElement = document.getElementById('aboutModal')!;
  if (event.target == modal) {
    closeAboutModal();
  }
}

// ============================================
// FONCTION AUDIO POUR LES ILLETTRÉS
// ============================================

function playPageAudio(): void {
  const audioBtn: HTMLElement = document.querySelector('.btn-audio')!;
  
  // Arrêter toute lecture en cours
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    audioBtn.classList.remove('playing');
    audioBtn.title = "Écouter la page";
    return;
  }

  // Marquer le bouton comme en cours de lecture
  audioBtn.classList.add('playing');
  audioBtn.title = "Arrêter la lecture";

  const currentPage: Element | null = document.querySelector('.page.active');
  if (!currentPage) return;

  const pageId: string = currentPage.id;
  const t: { [key: string]: string } = translations[lang];
  
  let textToSpeak: string = '';

  // Déterminer le texte à lire selon la page actuelle
  switch(pageId) {
    case 'page-accueil':
      textToSpeak = t.audioWelcome;
      break;
    case 'page-connexion':
      textToSpeak = t.audioConnexion;
      break;
    case 'page-confirmation':
      textToSpeak = t.audioConfirmation;
      break;
    case 'page-roles':
      textToSpeak = t.audioRoles;
      break;
    case 'page-guide':
      textToSpeak = t.audioGuide;
      break;
    case 'page-paysan':
      textToSpeak = t.audioPaysan;
      break;
    case 'page-scientifique':
      textToSpeak = t.audioScientifique;
      break;
    case 'page-citoyen':
      textToSpeak = t.audioCitoyen;
      break;
    case 'page-dashboard':
      textToSpeak = t.audioDashboard;
      break;
    case 'page-radio':
      textToSpeak = t.audioRadio;
      break;
    case 'page-final':
      textToSpeak = t.audioFinal;
      break;
    case 'page-map':
      textToSpeak = t.audioMap;
      break;
    default:
      textToSpeak = 'Page non reconnue';
  }

  // Configuration de la synthèse vocale
  const utterance: SpeechSynthesisUtterance = new SpeechSynthesisUtterance(textToSpeak);
  
  // Définir la langue selon la sélection
  switch(lang) {
    case 'ht':
      utterance.lang = 'ht-HT'; // Créole haïtien
      break;
    case 'fr':
      utterance.lang = 'fr-FR'; // Français
      break;
    case 'en':
      utterance.lang = 'en-US'; // Anglais
      break;
  }

  // Ajuster la vitesse et le volume
  utterance.rate = 0.8; // Un peu plus lent pour la clarté
  utterance.volume = 1.0;

  // Quand la lecture se termine, remettre le bouton à l'état normal
  utterance.onend = function() {
    audioBtn.classList.remove('playing');
    audioBtn.title = "Écouter la page";
  };

  // Gestion des erreurs
  utterance.onerror = function(event: SpeechSynthesisErrorEvent) {
    console.error('Erreur de synthèse vocale:', event.error);
    audioBtn.classList.remove('playing');
    audioBtn.title = "Écouter la page";
    // Essayer avec une langue de fallback
    if (lang === 'ht') {
      utterance.lang = 'fr-FR';
      window.speechSynthesis.speak(utterance);
    }
  };

  // Lire le texte
  window.speechSynthesis.speak(utterance);
}

// ============================================
// FONCTIONS RADIO
// ============================================

function toggleRadioRecording(type: 'private' | 'public'te' | 'public' = 'private'): void {
  const btnId: string = type === 'private' ? 'radioRecordBtn' : 'radioRecordBtnPublic';
  const statusId: string = type === 'private' ? 'radioStatusPrivate' : 'radioStatusPublic';
  
  const btn: HTMLElement = document.getElementById(btnId)!;
  const status: HTMLElement = document.getElementById(statusId)!;

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    status.innerText = 'Enregistrement audio non pris en charge sur ce navigateur.';
    return;
  }

  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
    btn.innerText = type === 'private' ? "Démarrer l'enregistrement" : "Démarrer la diffusion";
    status.innerText = "Enregistrement arrêté. Sauvegarde en cours...";
    return;
  }

  navigator.mediaDevices.getUserMedia({ audio: true })
    .then(stream => {
      mediaRecorder = new MediaRecorder(stream);
      radioChunks = [];
      mediaRecorder.ondataavailable = event => {
        if (event.data.size > 0) radioChunks.push(event.data);
      };
      mediaRecorder.onstop = () => {
        const blob: Blob = new Blob(radioChunks, { type: 'audio/webm' });
        addRadioBroadcast(blob, type as 'private' | 'public');
        status.innerText = "Enregistrement sauvegardé.";
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorder.start();
      btn.innerText = type === 'private' ? "Arrêter l'enregistrement" : "Arrêter la diffusion";
      status.innerText = "Enregistrement en cours...";
    })
    .catch(error => {
      status.innerText = "Impossible d'accéder au microphone.";
      console.error(error);
    });
}

function addRadioBroadcast(blob: Blob, type: 'private' | 'public' = 'private'): void {
  const url: string = URL.createObjectURL(blob);
  const timestamp: string = new Date().toLocaleString();
  
  radioBroadcasts.unshift({
    url,
    timestamp,
    type
  });
  
  // Sauvegarder dans localStorage selon le type
  const storageKey: string = type === 'private' ? 'radioBroadcastsPrivate' : 'radioBroadcastsPublic';
  const existing: RadioBroadcast[] = JSON.parse(localStorage.getItem(storageKey) || '[]');
  existing.unshift({ url, timestamp, type });
  localStorage.setItem(storageKey, JSON.stringify(existing));
  
  renderRadioList();
}

function renderRadioList(): void {
  // Liste privée
  const privateList: HTMLElement | null = document.getElementById('radioListPrivate');
  if (privateList) {
    const privateBroadcasts: RadioBroadcast[] = radioBroadcasts.filter((b: RadioBroadcast) => b.type === 'private' || !b.type);
    privateList.innerHTML = privateBroadcasts.map((broadcast, index) => `
      <div class="radio-item">
        <strong>Enregistrement ${privateBroadcasts.length - index}</strong>
        <small>${broadcast.timestamp}</small>
        <audio controls src="${broadcast.url}"></audio>
      </div>
    `).join('');
  }
  
  // Liste publique
  const publicList: HTMLElement | null = document.getElementById('radioListPublic');
  if (publicList) {
    const publicBroadcasts: RadioBroadcast[] = radioBroadcasts.filter((b: RadioBroadcast) => b.type === 'public');
    publicList.innerHTML = publicBroadcasts.map((broadcast, index) => `
      <div class="radio-item">
        <strong>Diffusion ${publicBroadcasts.length - index}</strong>
        <small>${broadcast.timestamp}</small>
        <audio controls src="${broadcast.url}"></audio>
      </div>
    `).join('');
  }
}

function playLatestBroadcast(type: 'private' | 'public' = 'private'): void {
  const broadcasts: RadioBroadcast[] = radioBroadcasts.filter((b: RadioBroadcast) => b.type === type || (type === 'private' && !b.type));
  const statusId: string = type === 'private' ? 'radioStatusPrivate' : 'radioStatusPublic';
  
  if (broadcasts.length === 0) {
    document.getElementById(statusId)!.innerText = 'Aucun enregistrement à lire.';
    return;
  }
  
  const audio: HTMLAudioElement = new Audio(broadcasts[0].url);
  audio.play();
  document.getElementById(statusId)!.innerText = 'Lecture du dernier enregistrement.';
}

// ============================================
// TIMER RADIO (PRIVÉ ET PUBLIC)
// ============================================

function updateRadioTimer(type: string): void {
  let seconds: number;
  let timerId: string;
  if (type === 'private') {
    seconds = radioSecondsPrivate;
    timerId = 'radioTimer';
  } else {
    seconds = radioSecondsPublic;
    timerId = 'radioTimerPublic';
  }
  
  const mins: number = Math.floor(seconds / 60);
  const secs: number = seconds % 60;
  document.getElementById(timerId)!.innerText = 
    `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  
  if (type === 'private') {
    radioSecondsPrivate++;
  } else {
    radioSecondsPublic++;
  }
}

function startRadioTimer(type: string): void {
  if (type === 'private') {
    radioSecondsPrivate = 0;
    document.getElementById('radioTimer')!.classList.add('recording');
    radioTimerPrivate = window.setInterval(() => updateRadioTimer('private'), 1000);
  } else {
    radioSecondsPublic = 0;
    document.getElementById('radioTimerPublic')!.classList.add('recording');
    radioTimerPublic = window.setInterval(() => updateRadioTimer('public'), 1000);
  }
}

function stopRadioTimer(type: string): void {
  if (type === 'private') {
    if (radioTimerPrivate !== null) {
      clearInterval(radioTimerPrivate);
      radioTimerPrivate = null;
    }
    document.getElementById('radioTimer')!.classList.remove('recording');
  } else {
    if (radioTimerPublic !== null) {
      clearInterval(radioTimerPublic);
      radioTimerPublic = null;
    }
    document.getElementById('radioTimerPublic')!.classList.remove('recording');
  }
}

// ============================================
// GESTION ONGLETS RADIO
// ============================================

function switchRadioTab(tab: string): void {
  // Masquer toutes les sections
  document.querySelectorAll('.radio-section').forEach(section => {
    section.classList.remove('active');
  });
  
  // Désactiver tous les onglets
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Activer l'onglet sélectionné
  if (tab === 'private') {
    document.getElementById('radioPrivate')!.classList.add('active');
    (document.querySelector('.tab-btn:first-child') as HTMLElement).classList.add('active');
  } else {
    document.getElementById('radioPublic')!.classList.add('active');
    (document.querySelector('.tab-btn:last-child') as HTMLElement).classList.add('active');
  }
}

// ============================================
// COMMENTAIRES & FEEDBACK
// ============================================

function submitFeedback(): void {
  const text: string = (document.getElementById('feedbackText') as HTMLInputElement).value;
  if (!text.trim()) return;
  
  feedbackList.unshift({
    text,
    user: currentUser?.nom || 'Utilisateur anonyme',
    date: new Date().toLocaleString()
  });
  
  localStorage.setItem('feedbackList', JSON.stringify(feedbackList));
  (document.getElementById('feedbackText') as HTMLInputElement).value = '';
  renderFeedback();
}

function renderFeedback(): void {
  const list: HTMLElement | null = document.getElementById('feedbackList');
  if (!list) return;
  
  if (feedbackList.length === 0) {
    list.innerHTML = '<p>Aucun commentaire pour le moment.</p>';
    return;
  }
  
  list.innerHTML = feedbackList.map(fb => `
    <div class="feedback-item">
      <strong>${fb.user}</strong>
      <small>${fb.date}</small>
      <p>${fb.text}</p>
    </div>
  `).join('');
}

// ============================================
// STATISTIQUES
// ============================================

function updateStatistics(): void {
  const today: string = new Date().toLocaleDateString();
  const stats: Stats = JSON.parse(localStorage.getItem('stats') || '{"lastDate":"' + today + '","todayCount":0,"monthCount":0}');
  
  if (stats.lastDate !== today) {
    stats.lastDate = today;
    stats.todayCount = 0;
    stats.monthCount = (stats.monthCount || 0) + 1;
  }
  
  stats.todayCount++;
  localStorage.setItem('stats', JSON.stringify(stats));
  
  // Charger les broadcasts radio
  const privateBroadcasts: RadioBroadcast[] = JSON.parse(localStorage.getItem('radioBroadcastsPrivate') || '[]');
  const publicBroadcasts: RadioBroadcast[] = JSON.parse(localStorage.getItem('radioBroadcastsPublic') || '[]');
  radioBroadcasts = [...privateBroadcasts, ...publicBroadcasts];
  
  document.getElementById('statToday')!.innerText = stats.todayCount.toString();
  document.getElementById('statMonth')!.innerText = stats.monthCount.toString();
  document.getElementById('statRadio')!.innerText = radioBroadcasts.length.toString();
}

// ============================================
// DÉCONNEXION
// ============================================

function logout(): void {
  const confirm: boolean = window.confirm('Êtes-vous sûr de vouloir vous déconnecter ?');
  if (confirm) {
    localStorage.removeItem('syansPouTeUser');
    currentUser = null;
    goToPage('page-accueil');
  }
}

// ============================================
// THERMOMÈTRE CLIMAT INTERACTIF
// ============================================

let climateTemp: number = 25;

function initThermometer(): void {
  const mercury: HTMLElement | null = document.getElementById('thermoMercury');
  if (mercury) {
    updateThermometerDisplay();
  }
}

function updateThermometerDisplay(): void {
  const mercury: HTMLElement | null = document.getElementById('thermoMercury');
  if (!mercury) return;
  
  const percent: number = ((climateTemp + 20) / 50) * 100;
  mercury.style.height = Math.max(0, Math.min(100, percent)) + '%';
  
  const display: HTMLElement | null = document.getElementById('thermoDisplay');
  if (display) display.innerText = climateTemp + '°C';
}

function adjustTemperature(change: number): void {
  climateTemp += change;
  climateTemp = Math.max(-20, Math.min(50, climateTemp));
  updateThermometerDisplay();
}

// ============================================
// MAP HAÏTI INTERACTIVE AVANCÉE
// ============================================

function initHaitiMap(): void {
  const mapContainer: HTMLElement | null = document.getElementById('interactiveHaitiMap');
  if (!mapContainer) return;
  
  const haitiMap: any('interactiveHaitiMap', {
    center: [19.0, -72.3],
    zoom: 7,
    zoomControl: tL.Map,
    attributionControl: true
  });
  
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '© OpenStreetMap contributors'
  }).addTo(haitiMap);
  
  // Ajouter les départements avec des marqueurs
  const departments: {name: string, lat: number, lng: number}[] = [
    {name: 'Ouest', lat: 18.6, lng: -72.3},
    {name: 'Nord', lat: 19.8, lng: -72.0},
    {name: 'Sud', lat: 18.2, lng: -73.2},
    {name: 'Centre', lat: 19.0, lng: -71.8},
    {name: 'Nord-Est', lat: 19.7, lng: -71.0},
    {name: 'Nord-Ouest', lat: 19.8, lng: -72.6}
  ];
  
  departments.forEach(dept => {
    L.circleMarker([dept.lat, dept.lng], {
      radius: 8,
      fillColor: '#0066cc',
      color: '#003366',
      weight: 2,
      opacity: 0.8,
      fillOpacity: 0.7
    })
    .bindPopup(`<strong>${dept.name}</strong>`)
    .on('click', function() {
      selectDepartmentFromMap(dept.name);
    })
    .addTo(haitiMap);
  });
}

function selectDepartmentFromMap(dept: string): void {
  if (!dept) {
    document.getElementById('mapInfo')!.innerText = 'Depatman chwazi: Yo pa chwazi ankò';
    return;
  }
  
  document.getElementById('departmentSelect')!.innerText = dept;
  document.getElementById('mapInfo')!.innerText = `Depatman chwazi: ${dept}`;
  
  // Si on est en inscription, remplir le select automatiquement
  const deptSelect: HTMLSelectElement | null = document.getElementById('departement') as HTMLSelectElement;
  if (deptSelect) {
    deptSelect.value = dept;
  }
}

// Initialiser la carte quand on va à la page-map
const originalGoToPage = goToPage;
window.goToPage = function(pageId: string) {
  originalGoToPage(pageId);
  if (pageId === 'page-map') {
    setTimeout(() => {
      initHaitiMap();
    }, 200);
  }
};

// ============================================
// INITIALISATION MINI-CARTE HAÏTI
// ============================================

function initMiniMap(): void {
  const miniMapElement: HTMLElement | null = document.getElementById('miniMap');
  if (!miniMapElement) return;

  // Coordonnées approximatives du centre d'Haïti
  const haitiCenter: [number, number] = [19.0, -72.3];
  
  // Créer la carte
  const miniMap: any('miniMap', {
    center: haitiCenter,
    zoom: 7,
    zoomControl: L.Mapse,
    attributionControl: false
  });

  // Ajouter une couche de tuiles simple
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
  }).addTo(miniMap);

  // Ajouter les frontières des départements (simplifiées)
  const departementsGeoJSON: any = {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {"name": "Ouest"},
        "geometry": {"type": "Polygon", "coordinates": [[[-72.8, 18.2], [-71.8, 18.2], [-71.8, 18.8], [-72.8, 18.8], [-72.8, 18.2]]]}
      },
      {
        "type": "Feature", 
        "properties": {"name": "Nord"},
        "geometry": {"type": "Polygon", "coordinates": [[[-72.5, 19.5], [-71.5, 19.5], [-71.5, 20.0], [-72.5, 20.0], [-72.5, 19.5]]]}
      },
      {
        "type": "Feature",
        "properties": {"name": "Sud"},
        "geometry": {"type": "Polygon", "coordinates": [[[-73.5, 18.0], [-72.5, 18.0], [-72.5, 18.5], [-73.5, 18.5], [-73.5, 18.0]]]}
      }
    ]
  };

  L.geoJSON(departementsGeoJSON, {
    style: {
      color: '#0066cc',
      weight: 2,
      opacity: 0.8,
      fillColor: '#e6f0ff',
      fillOpacity: 0.3
    },
    onEachFeature: function(feature: any, layer: any) {
      layer.bindPopup(feature.properties.name);
    }
  }).addTo(miniMap);
}

// Charger les données au démarrage
feedbackList = JSON.parse(localStorage.getItem('feedbackList') || '[]');
renderFeedback();
updateStatistics();

// ============================================
// INITIALISATION AU CHARGEMENT DE LA PAGE
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  fillDepartements();
  updateArrondissements();
  updateAllTexts();
  initMiniMap();
  goToPage('page-accueil');
});