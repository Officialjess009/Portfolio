// ============================================
// PLATEFORME BIOGEOCHIMIQUE ENVIRONNEMENTALE
// HAITI
// ============================================

let lang = "ht";
let currentUser = null;
let isAdminMode = false;
let adminClickCount = 0;

// 🌍 TRADUCTIONS COMPLÈTES
const translations = {
  ht: {
    // Accueil
    titleWelcome: "Byenvini",
    welcomeText: "Platfòm sa a dedye pou pwoteksyon anviwònman an ak edikasyon agrikol",
    aboutTitle: "À propos",
    aboutText: "La plateforme vous permet d'évaluer des paramètres essentiels comme le pH, et la qualité de l’eau, qui influencent directement la production agricole. Accessible à tous types de personnes, paysans, entreprise, citoyen, scientifique, elle permet aussi de mieux comprendre les cycles des nutriments (azote, phosphore…), les agriculteurs peuvent améliorer la fertilité des sols et augmenter leur production pour mieux comprendre inscrivez vous",
    btnStart: "S'inscrire",
    
    // Modal À Propos
    modalAboutTitle: "À propos de PBE-Lab",
    modalAboutContent: "La plateforme vous permet d'évaluer des paramètres essentiels comme le pH, et la qualité de l’eau, qui influencent directement la production agricole. Accessible à tous types de personnes, paysans, entreprise, citoyen, scientifique, elle permet aussi de mieux comprendre les cycles des nutriments (azote, phosphore…), les agriculteurs peuvent améliorer la fertilité des sols et augmenter leur production pour mieux comprendre inscrivez vous",
    
    // Audio pour illettrés
    audioWelcome: "Byenvini nan PBE-Lab. Platfòm sa a dedye pou pwoteksyon anviwònman ak edikasyon agrikòl",
    audioConnexion: "Anrejistre enfòmasyon ou yo. Non, prenon, nimewo telefòn, ak departeman",
    audioConfirmation: "Konfime enfòmasyon ou yo anvan kontinye",
    audioRoles: "Chwazi wòl ou: Peyizan, Syantis, Sitwayen, oswa Elèv",
    audioGuide: "Gid aprannisaj sou biogeochimi ak pwoteksyon anviwònman",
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
    labelProfession: "Pwofesyon",
    labelAutreProfession: "Lòt pwofesyon",
    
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
    sciWater: "Water Treatment",
    sciPublications: "Publications",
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
const haitiData = {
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
const guideModules = {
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
      <p><strong>Solisyon:</strong> Reforestasyon, enerji natirel, agrikilti sustènabl.</p>
    `
  }
};

const guideModules = {
  ...guideModules,
  ai: {
    title: "IA Anviwònman Ayisyen",
    content: `
      <h3>IA Entelijan sou Anviwònman Ayiti</h3>
      <p>Poze kesyon sou tè Ayiti, efè chimik sou tè, ak pwoteksyon anviwònman.</p>
      <div id="aiChat">
        <div id="aiMessages"></div>
        <input type="text" id="aiQuestion" placeholder="Poze kesyon ou...">
        <button onclick="askAI()">Poze</button>
      </div>
    `
  },
  quiz: {
    title: "Quiz Aprantisaj",
    content: `
      <h3>Test Konesans ou sou Anviwònman</h3>
      <div id="quizContainer">
        <div id="quizQuestion"></div>
        <div id="quizOptions"></div>
        <button id="quizNext" onclick="nextQuizQuestion()">Kesyon Swivan</button>
        <div id="quizScore"></div>
      </div>
    `
  }
};

const paysanModules = {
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
      <p><strong>Mache Lokal:</strong> Vant dirèk nan mache pliblik, pri kontwoye.</p>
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
      <p><strong>Drenaj:</strong> Tè ki gen dlo 24h pa bon - ajoute sab oswa fè lit eleye.</p>
    ` 
  }
};

const scientifiqueModules = {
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

const citoyenModules = {
  news: { 
    title: "Nouvel Anviwònman", 
    content: `
      <h3>Dènyè Nouvèl Anviwònman</h3>
      <p><strong>Deforestasyon:</strong> Perite te nan Masif Sel - sanve men plen defi.</p>
      <p><strong>Pollisyon Dlo:</strong> Alèt pale pòl Leogan, Malpas se pale dlo.</p>
      <p><strong>Chanjman Klima:</strong> Tempeati ogmante, sezon lapli destabilize.</p>
      <p><strong>Sante Komonote:</strong> Dlo kal enfeksyon, maladi kèk oswa epidemi.</p>
    ` 
  },
  events: { 
    title: "Evènman Anviwònman", 
    content: `
      <h3>Kalendriè Evènman Impotan</h3>
      <p><strong>Jou Tè (Avril 22):</strong> Selebrasyon pwatèksyon anviwònman.</p>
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
      <h3>Règlements Haïtiens sur l'Environnement</h3>
      <h4>🇭🇹 Règlements haïtiens : Sols, Propreté & Pollution chimique</h4>
      <p><strong>1. Droit à un environnement sain</strong><br>
      Tout citoyen a droit à un environnement propre et équilibré<br>
      L'État a le devoir de protéger l'environnement<br>
      📚 Source : Constitution haïtienne de 1987</p>
      
      <p><strong>2. Protection des sols</strong><br>
      Interdiction de dégrader les terres (érosion, déforestation)<br>
      Obligation d'utiliser les sols de manière rationnelle<br>
      Protection des zones agricoles et naturelles<br>
      Prévention de la perte de fertilité des sols</p>
      
      <p><strong>3. Propreté de l'environnement</strong><br>
      Interdiction de jeter des déchets dans les espaces publics<br>
      Interdiction de déverser des eaux usées dans la nature<br>
      Obligation de maintenir les lieux propres<br>
      Gestion correcte des déchets domestiques</p>
      
      <p><strong>4. Pollution chimique et substances dangereuses</strong><br>
      Interdiction de contaminer le sol avec des produits chimiques<br>
      Contrôle des déchets toxiques et industriels<br>
      Obligation de gérer les substances dangereuses de manière sécurisée<br>
      Protection des sols et de l'eau contre les produits nocifs</p>
      
      <p><strong>5. Responsabilités et sanctions</strong><br>
      Toute personne qui pollue l'environnement est responsable<br>
      Des sanctions peuvent être appliquées en cas de :<br>
      - pollution du sol<br>
      - mauvaise gestion des déchets<br>
      - utilisation dangereuse de produits chimiques</p>
      
      <p><strong>6. Lien avec la chimie (pour la plateforme)</strong><br>
      Les produits chimiques peuvent :<br>
      - polluer les sols<br>
      - contaminer l'eau<br>
      - nuire à la santé humaine<br>
      Une bonne gestion chimique permet :<br>
      - protéger l'environnement<br>
      - améliorer la qualité des sols<br>
      - réduire les risques sanitaires</p>
    ` 
  }
      <h3>Siynale Doenjan ak Alèt</h3>
      <p><strong>Pòl Dlo Konfamine:</strong> Foto, alizasyon, adres, telefon nodinatè.</p>
      <p><strong>Pòl Defonbeman:</strong> Siknal dachay nan komunote, konte nan kapas.</p>
      <p><strong>Maladi Sispèk:</strong> San detay, enpresyon, ki tèks asoye dlo.</p>
      <p><strong>Kontribisyon Data:</strong> Infòmasyon ouvènn sosyal Biogeo Ht.</p>
    ` 
  }
};

// FONCTIONS PRINCIPALES

function setLang(l) {
  lang = l;
  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  updateAllTexts();
}

function updateAllTexts() {
  const t = translations[lang];
  const elements = {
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
    "labelProfession": "labelProfession",
    "labelAutreProfession": "labelAutreProfession",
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
    const el = document.getElementById(id);
    if (el) el.innerText = t[key];
  }
}

function goToPage(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  if (pageId === 'page-radio') {
    renderRadioList();
  }
  window.scrollTo(0, 0);
}

function fillDepartements() {
  const select = document.getElementById('departement');
  for (const dept in haitiData) {
    const option = document.createElement('option');
    option.value = dept;
    option.innerText = dept;
    select.appendChild(option);
  }
}

function updateCommunes() {
  const dept = document.getElementById('departement').value;
  const select = document.getElementById('commune');
  select.innerHTML = '<option value="">-- Chwazi komyn --</option>';
  if (dept && haitiData[dept]) {
    for (const commune in haitiData[dept].communes) {
      const option = document.createElement('option');
      option.value = commune;
      option.innerText = commune;
      select.appendChild(option);
    }
  }
}

function updateSections() {
  const dept = document.getElementById('departement').value;
  const commune = document.getElementById('commune').value;
  const select = document.getElementById('section');
  select.innerHTML = '<option value="">-- Chwazi seksyon --</option>';
  if (dept && commune && haitiData[dept].communes[commune]) {
    const sections = haitiData[dept].communes[commune];
    sections.forEach(section => {
      const option = document.createElement('option');
      option.value = section;
      option.innerText = section;
      select.appendChild(option);
    });
  }
}

function updateArrondissements() {
  const arr = document.getElementById('arrondissement');
  arr.innerHTML = '<option value="">-- Chwazi arondisман --</option>';
  const arrs = ['Arondisман 1', 'Arondisман 2', 'Arondisман 3'];
  arrs.forEach(a => {
    const opt = document.createElement('option');
    opt.value = a;
    opt.innerText = a;
    arr.appendChild(opt);
  });
}

function submitConnexion(event) {
  event.preventDefault();
  const profession = document.getElementById('profession').value;
  const autreProfession = document.getElementById('autreProfession').value;
  currentUser = {
    nom: document.getElementById('nom').value,
    prenom: document.getElementById('prenom').value,
    telephone: document.getElementById('telephone').value,
    profession: profession === 'autre' ? autreProfession : profession,
    departement: document.getElementById('departement').value
  };
  
  // Afficher le message de vérification
  const verificationMsg = document.getElementById('verificationMessage');
  verificationMsg.classList.remove('hidden');
  
  // Sauvegarder en localStorage
  localStorage.setItem('pbeLabUser', JSON.stringify(currentUser));
  
  // Rediriger vers le dashboard après un court délai
  setTimeout(() => {
    goToPage('page-dashboard');
  }, 1500);
}

function startVoice(inputId) {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = lang === 'ht' ? 'ht-HT' : (lang === 'fr' ? 'fr-FR' : 'en-US');
  recognition.onresult = function(event) {
    document.getElementById(inputId).value = event.results[0][0].transcript;
  };
  recognition.start();
}

function selectRole(role) {
  currentUser.role = role;
  if (role === 'paysan') {
    goToPage('page-paysan');
  } else if (role === 'scientifique') {
    goToPage('page-scientifique');
  } else if (role === 'citoyen') {
    goToPage('page-citoyen');
  }
}

function openGuideModule(module) {
  const content = guideModules[module];
  document.getElementById('guideModuleContent').innerHTML = content.content;
  goToPage('page-guide-content');
}

function openPaysan(module) {
  const content = paysanModules[module];
  document.getElementById('paySanModuleContent').innerHTML = `<h2>${content.title}</h2>${content.content}`;
  goToPage('page-paysan-content');
}

function openScientifique(module) {
  const content = scientifiqueModules[module];
  document.getElementById('sciModuleContent').innerHTML = `<h2>${content.title}</h2>${content.content}`;
  goToPage('page-scientifique-content');
}

function openCitoyen(module) {
  const content = citoyenModules[module];
  document.getElementById('citModuleContent').innerHTML = `<h2>${content.title}</h2>${content.content}`;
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

function toggleAdminPanel() {
  if (!isAdminMode) {
    alert('Aksè Restrein - Admin Only!');
    return;
  }
  const panel = document.getElementById('admin-panel');
  panel.classList.toggle('hidden');
}

function updateLogo() {
  const url = document.getElementById('logoUrl').value;
  if (url) {
    document.getElementById('logoBig').style.backgroundImage = `url('${url}')`;
    document.getElementById('logoBig').style.backgroundSize = 'contain';
    alert('Logo mete avèk siksè!');
  }
}

function updateBackground() {
  const url = document.getElementById('bgImageUrl').value;
  if (url) {
    document.body.style.backgroundImage = `url('${url}')`;
    document.body.style.backgroundSize = 'cover';
    alert('Dèyè mete avèk siksè!');
  }
}

function saveCustomText() {
  const text = document.getElementById('customText').value;
  localStorage.setItem('customText', text);
  alert('Tèks sove!');
}

function exportUserData() {
  if (!currentUser) {
    alert('Pa gen itilizatè anrejitre');
    return;
  }
  const dataStr = JSON.stringify(currentUser, null, 2);
  const dataBlob = new Blob([dataStr], {type: 'application/json'});
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'user_data.json';
  link.click();
}

// ============================================
// FONCTIONS MODAL À PROPOS
// ============================================

function showAboutModal() {
  const modal = document.getElementById('aboutModal');
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden'; // Empêche le scroll du fond
}

function closeAboutModal() {
  const modal = document.getElementById('aboutModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto'; // Réactive le scroll
}

// Fermer la modal en cliquant en dehors
window.onclick = function(event) {
  const modal = document.getElementById('aboutModal');
  if (event.target == modal) {
    closeAboutModal();
  }
}

// ============================================
// FONCTION AUDIO POUR LES ILLETTRÉS
// ============================================

function playPageAudio() {
  const audioBtn = document.querySelector('.btn-audio');
  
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

  const currentPage = document.querySelector('.page.active');
  if (!currentPage) return;

  const pageId = currentPage.id;
  const t = translations[lang];
  
  let textToSpeak = '';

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
    default:
      textToSpeak = 'Page non reconnue';
  }

  // Configuration de la synthèse vocale
  const utterance = new SpeechSynthesisUtterance(textToSpeak);
  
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
  utterance.onerror = function(event) {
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

let mediaRecorder;
let radioChunks = [];
let radioBroadcasts = [];

function toggleRadioRecording(type = 'private') {
  const btnId = type === 'private' ? 'radioRecordBtn' : 'radioRecordBtnPublic';
  const statusId = type === 'private' ? 'radioStatusPrivate' : 'radioStatusPublic';
  
  const btn = document.getElementById(btnId);
  const status = document.getElementById(statusId);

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
        const blob = new Blob(radioChunks, { type: 'audio/webm' });
        addRadioBroadcast(blob, type);
        status.innerText = "Enregistrement sauvegardé.";
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorder.start();
      btn.innerText = type === 'private' ? "Arrêter l'enregistrement" : "Arrêter la diffusion";
      status.innerText = "Enregistrement en cours...";
    })
    .catch(error => {
      status.innerText = "Impossible d’accéder au microphone.";
      console.error(error);
    });
}

function addRadioBroadcast(blob) {
  const url = URL.createObjectURL(blob);
  radioBroadcasts.unshift({ url, date: new Date().toLocaleString() });
  renderRadioList();
}

function renderRadioList() {
  const list = document.getElementById('radioList');
  if (!list) return;
  if (radioBroadcasts.length === 0) {
    list.innerHTML = '<p>Aucun enregistrement disponible.</p>';
    return;
  }
  list.innerHTML = radioBroadcasts.map((broadcast, index) => `
    <div class="radio-item">
      <div>
        <strong>Enregistrement ${radioBroadcasts.length - index}</strong>
        <p>${broadcast.date}</p>
      </div>
      <audio controls src="${broadcast.url}"></audio>
    </div>
  `).join('');
}

function playLatestBroadcast() {
  if (radioBroadcasts.length === 0) {
    document.getElementById('radioStatus').innerText = 'Aucun enregistrement à lire.';
    return;
  }
  const audio = new Audio(radioBroadcasts[0].url);
  audio.play();
  document.getElementById('radioStatus').innerText = 'Lecture du dernier enregistrement.';
}

document.addEventListener('DOMContentLoaded', () => {
  fillDepartements();
  updateArrondissements();
  updateAllTexts();
  initMiniMap();
  goToPage('page-accueil');
});

// ============================================
// INITIALISATION MINI-CARTE HAÏTI
// ============================================

function initMiniMap() {
  const miniMapElement = document.getElementById('miniMap');
  if (!miniMapElement) return;

  // Coordonnées approximatives du centre d'Haïti
  const haitiCenter = [19.0, -72.3];
  
  // Créer la carte
  const miniMap = L.map('miniMap', {
    center: haitiCenter,
    zoom: 7,
    zoomControl: false,
    attributionControl: false
  });

  // Ajouter une couche de tuiles simple
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
  }).addTo(miniMap);

  // Ajouter les frontières des départements (simplifiées)
  const departementsGeoJSON = {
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
    onEachFeature: function(feature, layer) {
      layer.bindPopup(feature.properties.name);
    }
  }).addTo(miniMap);
}

// ============================================
// TIMER RADIO (PRIVÉ ET PUBLIC)
// ============================================

let radioTimerPrivate = null;
let radioSecondsPrivate = 0;
let radioTimerPublic = null;
let radioSecondsPublic = 0;

function updateRadioTimer(type) {
  let timer, seconds, timerId;
  if (type === 'private') {
    timer = radioTimerPrivate;
    seconds = radioSecondsPrivate;
    timerId = 'radioTimer';
  } else {
    timer = radioTimerPublic;
    seconds = radioSecondsPublic;
    timerId = 'radioTimerPublic';
  }
  
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  document.getElementById(timerId).innerText = 
    `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  
  if (type === 'private') {
    radioSecondsPrivate++;
  } else {
    radioSecondsPublic++;
  }
}

function startRadioTimer(type) {
  if (type === 'private') {
    radioSecondsPrivate = 0;
  

// ============================================
// GESTION ONGLETS RADIO
// ============================================

function switchRadioTab(tab) {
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
    document.getElementById('radioPrivate').classList.add('active');
    document.querySelector('.tab-btn:first-child').classList.add('active');
  } else {
    document.getElementById('radioPublic').classList.add('active');
    document.querySelector('.tab-btn:last-child').classList.add('active');
  }
}

// Modifier renderRadioList pour gérer privé/public
const originalRenderRadioList = renderRadioList;
window.renderRadioList = function() {
  // Liste privée
  const privateList = document.getElementById('radioListPrivate');
  if (privateList) {
    const privateBroadcasts = radioBroadcasts.filter(b => b.type === 'private' || !b.type);
    privateList.innerHTML = privateBroadcasts.map((broadcast, index) => `
      <div class="radio-item">
        <strong>Enregistrement ${privateBroadcasts.length - index}</strong>
        <small>${broadcast.timestamp || 'Date inconnue'}</small>
        <audio controls src="${broadcast.url}"></audio>
      </div>
    `).join('');
  }
  
  // Liste publique
  const publicList = document.getElementById('radioListPublic');
  if (publicList) {
    const publicBroadcasts = radioBroadcasts.filter(b => b.type === 'public');
    publicList.innerHTML = publicBroadcasts.map((broadcast, index) => `
      <div class="radio-item">
        <strong>Diffusion ${publicBroadcasts.length - index}</strong>
        <small>${broadcast.timestamp || 'Date inconnue'}</small>
        <audio controls src="${broadcast.url}"></audio>
      </div>
    `).join('');
  }
};

// Modifier addRadioBroadcast pour accepter le type
const originalAddRadioBroadcast = addRadioBroadcast;
window.addRadioBroadcast = function(blob, type = 'private') {
  const url = URL.createObjectURL(blob);
  const timestamp = new Date().toLocaleString();
  
  radioBroadcasts.unshift({
    url,
    timestamp,
    type
  });
  
  // Sauvegarder dans localStorage selon le type
  const storageKey = type === 'private' ? 'radioBroadcastsPrivate' : 'radioBroadcastsPublic';
  const existing = JSON.parse(localStorage.getItem(storageKey)) || [];
  existing.unshift({ url, timestamp, type });
  localStorage.setItem(storageKey, JSON.stringify(existing));
  
  renderRadioList();
};

// Modifier playLatestBroadcast pour accepter le type
const originalPlayLatestBroadcast = playLatestBroadcast;
window.playLatestBroadcast = function(type = 'private') {
  const broadcasts = radioBroadcasts.filter(b => b.type === type || (type === 'private' && !b.type));
  const statusId = type === 'private' ? 'radioStatusPrivate' : 'radioStatusPublic';
  
  if (broadcasts.length === 0) {
    document.getElementById(statusId).innerText = 'Aucun enregistrement à lire.';
    return;
  }
  
  const audio = new Audio(broadcasts[0].url);
  audio.play();
  document.getElementById(statusId).innerText = 'Lecture du dernier enregistrement.';
};  document.getElementById('radioTimer').classList.add('recording');
    radioTimerPrivate = setInterval(() => updateRadioTimer('private'), 1000);
  } else {
    radioSecondsPublic = 0;
    document.getElementById('radioTimerPublic').classList.add('recording');
    radioTimerPublic = setInterval(() => updateRadioTimer('public'), 1000);
  }
}

function stopRadioTimer(type) {
  if (type === 'private') {
    clearInterval(radioTimerPrivate);
    document.getElementById('radioTimer').classList.remove('recording');
  } else {
    clearInterval(radioTimerPublic);
    document.getElementById('radioTimerPublic').classList.remove('recording');
  }
}

// Modifier toggleRadioRecording pour accepter le type
const originalToggleRadioRecording = toggleRadioRecording;
window.toggleRadioRecording = function(type = 'private') {
  if (!mediaRecorder || mediaRecorder.state !== 'recording') {
    startRadioTimer(type);
  } else {
    stopRadioTimer(type);
  }
  originalToggleRadioRecording();
};

// ============================================
// COMMENTAIRES & FEEDBACK
// ============================================

let feedbackList = [];

function submitFeedback() {
  const text = document.getElementById('feedbackText').value;
  if (!text.trim()) return;
  
  feedbackList.unshift({
    text,
    user: currentUser?.nom || 'Utilisateur anonyme',
    date: new Date().toLocaleString()
  });
  
  localStorage.setItem('feedbackList', JSON.stringify(feedbackList));
  document.getElementById('feedbackText').value = '';
  renderFeedback();
}

function renderFeedback() {
  const list = document.getElementById('feedbackList');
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

function updateStatistics() {
  const today = new Date().toLocaleDateString();
  const stats = JSON.parse(localStorage.getItem('stats')) || {
    lastDate: today,
    todayCount: 0,
    monthCount: 0
  };
  
  if (stats.lastDate !== today) {
    stats.lastDate = today;
    stats.todayCount = 0;
    stats.monthCount = (stats.monthCount || 0) + 1;
  }
  
  stats.todayCount++;
  localStorage.setItem('stats', JSON.stringify(stats));
  

// Charger les broadcasts radio
const privateBroadcasts = JSON.parse(localStorage.getItem('radioBroadcastsPrivate')) || [];
const publicBroadcasts = JSON.parse(localStorage.getItem('radioBroadcastsPublic')) || [];
radioBroadcasts = [...privateBroadcasts, ...publicBroadcasts];
  document.getElementById('statToday').innerText = stats.todayCount;
  document.getElementById('statMonth').innerText = stats.monthCount;
  document.getElementById('statRadio').innerText = radioBroadcasts.length;
}

// ============================================
// DÉCONNEXION
// ============================================

function logout() {
  const confirm = window.confirm('Êtes-vous sûr de vouloir vous déconnecter ?');
  if (confirm) {
    localStorage.removeItem('pbeLabUser');
    currentUser = null;
    goToPage('page-accueil');
  }
}

// ============================================
// THERMOMÈTRE CLIMAT INTERACTIF
// ============================================

let climateTemp = 25;

function initThermometer() {
  const mercury = document.getElementById('thermoMercury');
  if (mercury) {
    updateThermometerDisplay();
  }
}

function updateThermometerDisplay() {
  const mercury = document.getElementById('thermoMercury');
  if (!mercury) return;
  
  const percent = ((climateTemp + 20) / 50) * 100;
  mercury.style.height = Math.max(0, Math.min(100, percent)) + '%';
  
  const display = document.getElementById('thermoDisplay');
  if (display) display.innerText = climateTemp + '°C';
}

function adjustTemperature(change) {
  climateTemp += change;
  climateTemp = Math.max(-20, Math.min(50, climateTemp));
  updateThermometerDisplay();
}

// ============================================
// MAP HAÏTI INTERACTIVE AVANCÉE
// ============================================

function initHaitiMap() {
  const mapContainer = document.getElementById('interactiveHaitiMap');
  if (!mapContainer) return;
  
  const haitiMap = L.map('interactiveHaitiMap', {
    center: [19.0, -72.3],
    zoom: 7,
    zoomControl: true,
    attributionControl: true
  });
  
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '© OpenStreetMap contributors'
  }).addTo(haitiMap);
  
  // Ajouter les départements avec des marqueurs
  const departments = [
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

function selectDepartmentFromMap(dept) {
  if (!dept) {
    document.getElementById('mapInfo').innerText = 'Depatman chwazi: Yo pa chwazi ankò';
    return;
  }
  
  document.getElementById('departmentSelect').value = dept;
  document.getElementById('mapInfo').innerText = `Depatman chwazi: ${dept}`;
  
  // Si on est en inscription, remplir le select automatiquement
  const deptSelect = document.getElementById('departement');
  if (deptSelect) {
    deptSelect.value = dept;
  }
}

// Initialiser la carte quand on va à la page-map
const originalGoToPage = goToPage;
window.goToPage = function(pageId) {
  originalGoToPage(pageId);
  if (pageId === 'page-map') {
    setTimeout(() => {
      initHaitiMap();
    }, 200);
  }
};

// Charger les données au démarrage
feedbackList = JSON.parse(localStorage.getItem('feedbackList')) || [];
renderFeedback();
updateStatistics();

// IA Chat
function askAI() {
  const question = document.getElementById('aiQuestion').value.toLowerCase();
  const messages = document.getElementById('aiMessages');
  if (!question.trim()) return;
  
  messages.innerHTML += `<div class="ai-user">${question}</div>`;
  
  let response = "Mwen pa konnen repons kesyon sa a. Eseye poze yon kesyon sou tè Ayiti oswa efè chimik sou anviwònman.";
  
  if (question.includes('ph') || question.includes('acidité')) {
    response = "pH nan tè Ayiti varye selon depatman. Nan sid, tè yo pi asid (pH 5-6), nan nò yo pi net (pH 6-7). Sa enfliyanse fètilite ak chwa kiltir.";
  } else if (question.includes('sol') || question.includes('tè')) {
    response = "Tè Ayiti divize an: tè wouj (fètil nan sid), tè nwa (rich nan òganik nan nò), tè jòn (mwayen fètil). Chak gen bezwen fètilizasyon diferan.";
  } else if (question.includes('chimik') || question.includes('pollution')) {
    response = "Pwodui chimik ka kontamine tè ak dlo. Nan Ayiti, itilizasyon engrais san kontwòl ka ogmante nitrat nan dlo, afekte sante moun ak plant.";
  } else if (question.includes('eau') || question.includes('dlo')) {
    response = "Kalite dlo nan Ayiti varye. Nan zòn iben, polisyon chimik komen. Filtasyon ak tretman natirel ka amelyore kalite pou agrikilti.";
  }
  
  messages.innerHTML += `<div class="ai-response">${response}</div>`;
  document.getElementById('aiQuestion').value = '';
  messages.scrollTop = messages.scrollHeight;
}

// Quiz
let currentQuizIndex = 0;
let quizScore = 0;
const quizQuestions = [
  {
    question: "Ki siklasyon eleman chimik ki pi enpòtan pou plant?",
    options: ["Karbon", "Nitroj", "Oksijèn", "Idwojèn"],
    answer: 1
  },
  {
    question: "Ki kalite tè ki pi komen nan sid Ayiti?",
    options: ["Tè wouj", "Tè nwa", "Tè jòn", "Tè blan"],
    answer: 0
  },
  {
    question: "Ki pwodui chimik ki ka kontamine tè?",
    options: ["Engrais", "Pesticides", "Ibrid", "Tout sa yo"],
    answer: 3
  }
];

function startQuiz() {
  currentQuizIndex = 0;
  quizScore = 0;
  showQuizQuestion();
}

function showQuizQuestion() {
  if (currentQuizIndex >= quizQuestions.length) {
    document.getElementById('quizScore').innerText = `Nòt ou: ${quizScore}/${quizQuestions.length}`;
    return;
  }
  
  const q = quizQuestions[currentQuizIndex];
  document.getElementById('quizQuestion').innerText = q.question;
  const optionsDiv = document.getElementById('quizOptions');
  optionsDiv.innerHTML = q.options.map((opt, i) => 
    `<button onclick="checkQuizAnswer(${i})">${opt}</button>`
  ).join('');
}

function checkQuizAnswer(selected) {
  if (selected === quizQuestions[currentQuizIndex].answer) {
    quizScore++;
  }
  currentQuizIndex++;
  showQuizQuestion();
}

function nextQuizQuestion() {
  checkQuizAnswer(-1); // No answer selected
}

function openGuideModule(module) {
  if (guideModules[module]) {
    document.getElementById('guideModuleContent').innerHTML = guideModules[module].content;
    goToPage('page-guide-content');
    if (module === 'quiz') {
      startQuiz();
    }
  }
}

// Initialiser les selects
fillDepartements();

// Event listener pour la profession
document.getElementById('profession').addEventListener('change', function() {
  const autreGroup = document.getElementById('autreProfessionGroup');
  if (this.value === 'autre') {
    autreGroup.style.display = 'block';
  } else {
    autreGroup.style.display = 'none';
  }
});