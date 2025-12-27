import projectChatbot from "@/assets/project-chatbot.jpg";
import projectVision from "@/assets/project-vision.jpg";
import nlpEssentials from "@/assets/nlp-essentials.png";
import pythonProject from "@/assets/python-project.png";

import kozina5 from "@/assets/3d-project/KOZINA5.jpg";
import kozina7 from "@/assets/3d-project/KOZINA7.jpg";
import kozina8 from "@/assets/3d-project/KOZINA8.jpg";
import parfum from "@/assets/3d-project/marouan-parfum2.jpg";
import watch from "@/assets/3d-project/watch.jpg";
import buildingRender from "@/assets/3d-project/building-render.jpg";

import medimarDashboard from "@/assets/medimar/dashboard.png";
import medimarSummary from "@/assets/medimar/dashboard-summary.png";
import medimarAppointments from "@/assets/medimar/appointments.png";
import medimarLabResults from "@/assets/medimar/lab-results.png";
import medimarChat from "@/assets/medimar/chat.png";

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  images?: string[];
  technologies: string[];
  github: string;
  demo?: string;
  featured: boolean;
  category: string;
  challenges: string[];
  solutions: string[];
  features: string[];
}

import { Language } from "@/contexts/LanguageContext";

export const projectsEn: Project[] = [
  {
    id: "medimar-health-platform",
    title: "Medimar Health Platform",
    description: "A modern, secure, and intelligent web application that bridges the gap between patients and healthcare providers.",
    fullDescription: `Medimar Health Platform is a modern, secure, and intelligent web application that bridges the gap between patients and healthcare providers. Built as a full-stack solution, it centralizes medical record management, appointment scheduling, and real-time health tracking, while integrating AI-assisted diagnostics to support informed healthcare decisions.

Key Features:
- **User Authentication & Role-Based Dashboards**: Patients and doctors have secure, personalized dashboards with role-specific functionalities.
- **AI Diagnosis Assistant**: An AI-powered assistant analyzes patient symptoms and medical history to provide preliminary insights, helping doctors make faster, informed decisions.
- **Medical Document Management**: Upload, store, and access medical records securely, including lab results, MRI scans, and other vital documents.
- **Real-Time Health Tracking**: Visualize health metrics like BMI, blood pressure, and other vital signs with interactive charts and graphs.
- **Profile Management**: Detailed patient profiles and professional doctor profiles, ensuring accurate and personalized healthcare interactions.

Why It’s Valuable:
Medimar Health Platform demonstrates the intersection of full-stack development, AI integration, and healthcare technology. It highlights the ability to build secure, data-driven applications with practical real-world applications. This project is a standout example of modern web development with an emphasis on user experience, privacy, and innovation in digital healthcare.`,
    image: medimarDashboard,
    images: [medimarDashboard, medimarSummary, medimarAppointments, medimarLabResults, medimarChat],
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "PHP 7.4+", "Oracle XE", "Docker", "OpenRouter AI"],
    github: "https://github.com/Marouan-TALEB/Medimar_health_project",
    featured: true,
    category: "Full Stack & AI",
    challenges: [
      "Integrating AI for real-time diagnosis suggestions",
      "Ensuring secure role-based access control",
      "Managing complex database relationships for medical records",
      "Visualizing health data effectively"
    ],
    solutions: [
      "Used OpenRouter AI API for context-aware suggestions",
      "Implemented robust session management and data validation",
      "Designed a normalized database schema in Oracle XE",
      "Utilized interactive charting libraries for health metrics"
    ],
    features: [
      "AI Diagnosis Assistant",
      "Role-Based Dashboards",
      "Medical Document Management",
      "Real-Time Health Tracking",
      "Secure Authentication"
    ]
  },

  {
    id: "nlp-essentials",
    title: "Natural Language Processing (NLP) Essentials",
    description:
      "A comprehensive practical project covering the entire NLP workflow, from text preprocessing to advanced transformer models. Bridges theory with real-world implementation.",
    fullDescription: `This project serves as a comprehensive practical implementation of Natural Language Processing (NLP) fundamentals. It is designed as a structured learning resource that walks through the entire NLP pipeline, making complex concepts accessible and actionable.

The work covers every critical stage of NLP, starting with essential text preprocessing techniques like tokenization, stopword removal, stemming, and lemmatization. It progresses to feature extraction methods including Bag-of-Words, TF-IDF, and N-grams, providing the foundation for machine learning models.

Advanced topics are explored in depth, including Part-of-Speech (POS) tagging using spaCy, topic modeling with LDA and LSA, and sentiment analysis using a variety of approaches—from rule-based libraries like TextBlob and VADER to state-of-the-art Transformer models from HuggingFace.

The project culminates in a full end-to-end NLP pipeline example, demonstrating how to integrate these components into a cohesive workflow. Each section is paired with clear explanations and executable Python code, making it an invaluable reference for both beginners and practitioners looking to solidify their understanding of NLP.`,
    image: nlpEssentials,
    technologies: ["Python", "NLTK", "spaCy", "Scikit-learn", "Gensim", "TextBlob", "Transformers (HuggingFace)"],
    github: "https://github.com/Marouan-TALEB/NLP",
    featured: true,
    category: "Data Science & NLP",
    challenges: [
      "Simplifying complex NLP concepts for a broad audience",
      "Choosing the right balance between classical methods and modern deep learning",
      "Designing a pipeline that is both general-purpose and practically useful",
      "Ensuring code examples are clear, reproducible, and efficient"
    ],
    solutions: [
      "Adopted a step-by-step progression with clear, jargon-free explanations",
      "Combined foundational techniques with cutting-edge transformer models for a holistic view",
      "Provided modular code snippets that can be easily adapted for specific tasks",
      "Included a complete, runnable mini-pipeline to demonstrate real-world application"
    ],
    features: [
      "Clean explanations for beginners",
      "Practical end-to-end pipeline",
      "Code snippets for every concept",
      "Balanced mix of theory and hands-on examples",
      "Modular structure covering the whole NLP ecosystem",
      "Comprehensive coverage of preprocessing to transformers"
    ]
  },
  {
    id: "python-masterclass",
    title: "Python Masterclass: 100 Days of Code",
    description:
      "A comprehensive journey through 100 days of Python programming, mastering everything from basic syntax to advanced web development and data science.",
    fullDescription: `This project represents a rigorous 100-day journey through the Python programming language, demonstrating a complete mastery of its ecosystem. It serves as a testament to disciplined learning and practical application across a wide range of domains.

The curriculum begins with the fundamentals—variables, loops, functions, and object-oriented programming (OOP)—building a rock-solid foundation. It then progresses to intermediate topics like file handling (CSV, JSON), error management, and working with external libraries.

The portfolio showcases diverse applications including:
- **Web Development**: Building dynamic websites and RESTful APIs using Flask and Django.
- **Automation & Scripting**: Creating bots and scripts to automate daily tasks, including web scraping with Selenium and BeautifulSoup.
- **GUI Development**: Designing desktop applications with Tkinter and Turtle graphics.
- **Data Science**: Analyzing and visualizing data using Pandas, NumPy, and Matplotlib.
- **Game Development**: Creating interactive games like Snake, Pong, and Turtle Crossing.

Each day's project is a standalone application that solves a specific problem, cumulatively proving the ability to tackle complex software engineering challenges using Python.`,
    image: pythonProject,
    technologies: ["Python", "Flask", "Django", "Selenium", "Pandas", "NumPy", "Tkinter", "BeautifulSoup", "APIs"],
    github: "https://github.com/Marouan-TALEB/Python",
    featured: true,
    category: "Software Development",
    challenges: [
      "Maintaining consistency over 100 days of continuous coding",
      "Mastering diverse libraries and frameworks with different paradigms",
      "Debugging complex logic in game development and web scraping",
      "Deploying web applications to production environments"
    ],
    solutions: [
      "Adopted a modular approach to break down complex projects into manageable daily tasks",
      "Utilized official documentation and community resources to overcome technical roadblocks",
      "Implemented rigorous testing and error handling for robust applications",
      "Built a diverse portfolio of 100+ mini-projects demonstrating versatility"
    ],
    features: [
      "100+ Mini-Projects",
      "Web Scraping Bots",
      "Data Analysis Dashboards",
      "Desktop GUI Applications",
      "2D Game Development",
      "RESTful API Integration"
    ]
  },
  {
    id: "proxmox-virtualization-lab",
    title: "Proxmox Virtualization Lab",
    description:
      "Complete home lab infrastructure on Proxmox VE with multiple VMs and containers. Includes Active Directory, automated Linux backups, Docker environments, and network segmentation with VLANs.",
    fullDescription: `This Proxmox Virtualization Lab represents a comprehensive home lab infrastructure that mirrors enterprise-level environments. Built on Proxmox VE, the lab hosts multiple virtual machines and LXC containers, providing a platform for learning, testing, and development.

The infrastructure includes a fully functional Windows Server with Active Directory for identity management, multiple Linux servers running various services, and Docker environments for containerized applications. Network segmentation using VLANs ensures proper isolation between different service tiers.

Automated backup solutions protect all critical data, with scheduled snapshots and off-site replication. The lab serves as a testing ground for networking concepts, security configurations, and system administration best practices.`,
    image: projectChatbot,
    technologies: ["Proxmox", "Linux", "Docker", "Active Directory", "Networking", "VLAN", "Bash"],
    github: "https://github.com/Marouan-TALEB/Home-Lab-Proxmox.git",
    demo: "#",
    featured: true,
    category: "Infrastructure",
    challenges: [
      "Limited hardware resources for multiple VMs",
      "Complex network topology with VLANs",
      "Ensuring high availability for critical services",
      "Automating routine maintenance tasks"
    ],
    solutions: [
      "Optimized resource allocation with containers where possible",
      "Configured managed switches with proper VLAN tagging",
      "Implemented clustering and failover for essential VMs",
      "Developed Bash scripts for automated backups and updates"
    ],
    features: [
      "Multi-VM Proxmox cluster",
      "Active Directory domain",
      "VLAN network segmentation",
      "Automated backup system",
      "Docker container hosting",
      "Monitoring with Grafana/Prometheus"
    ]
  },
  {
    id: "3d-modeling-animation",
    title: "3D Modeling & Animation",
    description:
      "A professional collection of architectural visualizations and product renders created in Blender and Cycles, featuring photorealistic interiors and precision hard-surface modeling.",
    fullDescription: `This portfolio section showcases a diverse collection of 3D work ranging from architectural visualization to high-end product rendering. The projects demonstrate a mastery of Blender and the Cycles rendering engine, focusing on photorealism, composition, and material accuracy.

The collection features several modern kitchen interior renders, fully modeled with a focus on realistic lighting and PBR materials. The white and wood theme is complemented by detailed appliances and a bar table setup, creating a clean and inviting atmosphere. A bathroom interior render further explores interior design, highlighting intricate texture details in the modern tiles and the interplay of light on the circular mirror and wooden cabinetry.

On the product design side, the portfolio includes a studio-lit render of a 'Marouan' perfume bottle, showcasing the ability to handle complex reflective materials and fluid forms. Additionally, a high-quality watch render with a leather strap demonstrates precision hard-surface modeling and the use of depth of field to create a cinematic look.

All projects utilize a clean modeling workflow with rig-friendly topology, ensuring they are ready for animation. The final images are the result of careful composition and post-processing to achieve a professional, polished aesthetic.`,
    image: buildingRender,
    images: [buildingRender, kozina5, kozina7, kozina8, parfum, watch],
    technologies: ["Blender", "Cycles Rendering", "PBR Texturing", "Interior Lighting", "Studio Lighting", "High-poly Modeling"],
    github: "https://github.com/marouan-taleb",
    featured: true,
    category: "3D & Creative",
    challenges: [
      "Achieving photorealism in complex interior scenes",
      "Balancing lighting for both bright kitchens and moody bathrooms",
      "Creating realistic hard-surface details for small objects like watches",
      "Handling complex reflections and refractions in glass materials"
    ],
    solutions: [
      "Utilized Cycles rendering engine with PBR materials for accurate light interaction",
      "Implemented a mix of HDRi and area lights for natural illumination",
      "Employed high-poly modeling techniques for precision and detail",
      "Used advanced shader nodes to simulate realistic glass and liquid properties"
    ],
    features: [
      "Architectural visualization",
      "Product rendering",
      "Lighting design",
      "Material creation",
      "Animation readiness",
      "Clean modeling workflow"
    ]
  },
];

export const projectsFr: Project[] = [
  {
    id: "medimar-health-platform",
    title: "Plateforme de Santé Medimar",
    description: "Une application web moderne, sécurisée et intelligente qui comble le fossé entre les patients et les prestataires de soins de santé.",
    fullDescription: `La Plateforme de Santé Medimar est une application web moderne, sécurisée et intelligente qui comble le fossé entre les patients et les prestataires de soins de santé. Conçue comme une solution complète, elle centralise la gestion des dossiers médicaux, la prise de rendez-vous et le suivi de la santé en temps réel, tout en intégrant des diagnostics assistés par IA pour soutenir des décisions médicales éclairées.

Fonctionnalités Clés :
- **Authentification et Tableaux de Bord** : Les patients et les médecins disposent de tableaux de bord sécurisés et personnalisés.
- **Assistant de Diagnostic IA** : Un assistant alimenté par l'IA analyse les symptômes pour fournir des informations préliminaires.
- **Gestion des Documents Médicaux** : Téléchargement et stockage sécurisé des dossiers médicaux, y compris les résultats de laboratoire et les IRM.
- **Suivi de Santé en Temps Réel** : Visualisation des métriques de santé comme l'IMC et la pression artérielle avec des graphiques interactifs.
- **Gestion de Profil** : Profils détaillés pour les patients et les médecins.

Pourquoi c'est précieux :
Ce projet démontre l'intersection du développement full-stack, de l'intégration de l'IA et de la technologie de la santé. Il met en évidence la capacité à créer des applications sécurisées et axées sur les données.`,
    image: medimarDashboard,
    images: [medimarDashboard, medimarSummary, medimarAppointments, medimarLabResults, medimarChat],
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "PHP 7.4+", "Oracle XE", "Docker", "OpenRouter AI"],
    github: "https://github.com/Marouan-TALEB/Medimar_health_project",
    featured: true,
    category: "Full Stack & IA",
    challenges: [
      "Intégration de l'IA pour des suggestions de diagnostic en temps réel",
      "Garantir un contrôle d'accès sécurisé basé sur les rôles",
      "Gestion des relations de base de données complexes",
      "Visualisation efficace des données de santé"
    ],
    solutions: [
      "Utilisation de l'API OpenRouter AI pour des suggestions contextuelles",
      "Mise en œuvre d'une gestion de session robuste",
      "Conception d'un schéma de base de données normalisé dans Oracle XE",
      "Utilisation de bibliothèques graphiques interactives"
    ],
    features: [
      "Assistant de Diagnostic IA",
      "Tableaux de Bord par Rôle",
      "Gestion Documents Médicaux",
      "Suivi Santé Temps Réel",
      "Authentification Sécurisée"
    ]
  },

  {
    id: "nlp-essentials",
    title: "Essentiels du Traitement du Langage Naturel (NLP)",
    description:
      "Un projet pratique complet couvrant l'ensemble du flux de travail NLP, du prétraitement du texte aux modèles de transformateurs avancés. Fait le lien entre la théorie et la mise en œuvre réelle.",
    fullDescription: `Ce projet sert de mise en œuvre pratique complète des fondamentaux du Traitement du Langage Naturel (NLP). Il est conçu comme une ressource d'apprentissage structurée qui parcourt l'ensemble du pipeline NLP, rendant les concepts complexes accessibles et exploitables.

Le travail couvre chaque étape critique du NLP, en commençant par les techniques essentielles de prétraitement de texte comme la tokenisation, la suppression des mots vides, la radicalisation et la lemmatisation. Il progresse vers des méthodes d'extraction de caractéristiques, y compris Bag-of-Words, TF-IDF et N-grams, fournissant la base pour les modèles d'apprentissage automatique.

Les sujets avancés sont explorés en profondeur, y compris l'étiquetage morphosyntaxique (POS) utilisant spaCy, la modélisation de sujets avec LDA et LSA, et l'analyse des sentiments utilisant diverses approches—des bibliothèques basées sur des règles comme TextBlob et VADER aux modèles Transformer de pointe de HuggingFace.

Le projet culmine avec un exemple complet de pipeline NLP de bout en bout, démontrant comment intégrer ces composants dans un flux de travail cohérent.`,
    image: nlpEssentials,
    technologies: ["Python", "NLTK", "spaCy", "Scikit-learn", "Gensim", "TextBlob", "Transformers (HuggingFace)"],
    github: "https://github.com/Marouan-TALEB/NLP",
    featured: true,
    category: "Science des Données & NLP",
    challenges: [
      "Simplifier des concepts NLP complexes pour un large public",
      "Choisir le bon équilibre entre les méthodes classiques et l'apprentissage profond moderne",
      "Concevoir un pipeline à la fois généraliste et pratiquement utile",
      "Garantir que les exemples de code sont clairs, reproductibles et efficaces"
    ],
    solutions: [
      "Adoption d'une progression étape par étape avec des explications claires et sans jargon",
      "Combinaison de techniques fondamentales avec des modèles de transformateurs de pointe",
      "Fourniture d'extraits de code modulaires facilement adaptables",
      "Inclusion d'un mini-pipeline complet et exécutable pour démontrer l'application réelle"
    ],
    features: [
      "Explications claires pour les débutants",
      "Pipeline pratique de bout en bout",
      "Extraits de code pour chaque concept",
      "Mélange équilibré de théorie et d'exemples pratiques",
      "Structure modulaire couvrant tout l'écosystème NLP",
      "Couverture complète du prétraitement aux transformateurs"
    ]
  },
  {
    id: "python-masterclass",
    title: "Masterclass Python : 100 Jours de Code",
    description:
      "Un voyage complet à travers 100 jours de programmation Python, maîtrisant tout, de la syntaxe de base au développement web avancé et à la science des données.",
    fullDescription: `Ce projet représente un voyage rigoureux de 100 jours à travers le langage de programmation Python, démontrant une maîtrise complète de son écosystème. Il sert de témoignage d'un apprentissage discipliné et d'une application pratique dans un large éventail de domaines.

Le programme commence par les fondamentaux—variables, boucles, fonctions et programmation orientée objet (POO)—construisant une base solide comme le roc. Il progresse ensuite vers des sujets intermédiaires comme la gestion de fichiers (CSV, JSON), la gestion des erreurs et le travail avec des bibliothèques externes.

Le portfolio présente diverses applications, notamment :
- **Développement Web** : Création de sites web dynamiques et d'API RESTful utilisant Flask et Django.
- **Automatisation & Scripting** : Création de bots et de scripts pour automatiser les tâches quotidiennes, y compris le web scraping avec Selenium et BeautifulSoup.
- **Développement GUI** : Conception d'applications de bureau avec Tkinter et les graphiques Turtle.
- **Science des Données** : Analyse et visualisation de données utilisant Pandas, NumPy et Matplotlib.
- **Développement de Jeux** : Création de jeux interactifs comme Snake, Pong et Turtle Crossing.`,
    image: pythonProject,
    technologies: ["Python", "Flask", "Django", "Selenium", "Pandas", "NumPy", "Tkinter", "BeautifulSoup", "APIs"],
    github: "https://github.com/Marouan-TALEB/Python",
    featured: true,
    category: "Développement Logiciel",
    challenges: [
      "Maintenir la cohérence sur 100 jours de codage continu",
      "Maîtriser diverses bibliothèques et cadres avec différents paradigmes",
      "Déboguer une logique complexe dans le développement de jeux et le web scraping",
      "Déployer des applications web dans des environnements de production"
    ],
    solutions: [
      "Adoption d'une approche modulaire pour décomposer les projets complexes en tâches quotidiennes",
      "Utilisation de la documentation officielle et des ressources communautaires",
      "Mise en œuvre de tests rigoureux et d'une gestion des erreurs",
      "Construction d'un portfolio diversifié de plus de 100 mini-projets"
    ],
    features: [
      "100+ Mini-Projets",
      "Bots de Web Scraping",
      "Tableaux de bord d'analyse de données",
      "Applications GUI de bureau",
      "Développement de jeux 2D",
      "Intégration d'API RESTful"
    ]
  },
  {
    id: "proxmox-virtualization-lab",
    title: "Laboratoire de Virtualisation Proxmox",
    description:
      "Infrastructure complète de laboratoire à domicile sur Proxmox VE avec plusieurs VM et conteneurs. Comprend Active Directory, des sauvegardes Linux automatisées, des environnements Docker et une segmentation réseau avec VLAN.",
    fullDescription: `Ce laboratoire de virtualisation Proxmox représente une infrastructure complète de laboratoire à domicile qui reflète les environnements de niveau entreprise. Construit sur Proxmox VE, le laboratoire héberge plusieurs machines virtuelles et conteneurs LXC, offrant une plateforme pour l'apprentissage, les tests et le développement.

L'infrastructure comprend un serveur Windows entièrement fonctionnel avec Active Directory pour la gestion des identités, plusieurs serveurs Linux exécutant divers services et des environnements Docker pour les applications conteneurisées. La segmentation du réseau à l'aide de VLAN assure une isolation appropriée entre les différents niveaux de service.

Des solutions de sauvegarde automatisées protègent toutes les données critiques, avec des instantanés programmés et une réplication hors site. Le laboratoire sert de terrain d'essai pour les concepts de réseau, les configurations de sécurité et les meilleures pratiques d'administration système.`,
    image: projectChatbot,
    technologies: ["Proxmox", "Linux", "Docker", "Active Directory", "Networking", "VLAN", "Bash"],
    github: "https://github.com/Marouan-TALEB/Home-Lab-Proxmox.git",
    demo: "#",
    featured: true,
    category: "Infrastructure",
    challenges: [
      "Ressources matérielles limitées pour plusieurs VM",
      "Topologie réseau complexe avec VLAN",
      "Assurer une haute disponibilité pour les services critiques",
      "Automatiser les tâches de maintenance de routine"
    ],
    solutions: [
      "Allocation optimisée des ressources avec des conteneurs lorsque cela est possible",
      "Configuration de commutateurs gérés avec un balisage VLAN approprié",
      "Mise en œuvre du clustering et du basculement pour les VM essentielles",
      "Développement de scripts Bash pour les sauvegardes et mises à jour automatisées"
    ],
    features: [
      "Cluster Proxmox multi-VM",
      "Domaine Active Directory",
      "Segmentation réseau VLAN",
      "Système de sauvegarde automatisé",
      "Hébergement de conteneurs Docker",
      "Surveillance avec Grafana/Prometheus"
    ]
  },
  {
    id: "3d-modeling-animation",
    title: "Modélisation et Animation 3D",
    description:
      "Une collection professionnelle de visualisations architecturales et de rendus de produits créés dans Blender et Cycles, présentant des intérieurs photoréalistes et une modélisation de surface dure de précision.",
    fullDescription: `Cette section du portfolio présente une collection diversifiée de travaux 3D allant de la visualisation architecturale au rendu de produits haut de gamme. Les projets démontrent une maîtrise de Blender et du moteur de rendu Cycles, en se concentrant sur le photoréalisme, la composition et la précision des matériaux.

La collection comprend plusieurs rendus d'intérieur de cuisine moderne, entièrement modélisés avec un accent sur l'éclairage réaliste et les matériaux PBR. Le thème blanc et bois est complété par des appareils détaillés et une configuration de table de bar, créant une atmosphère propre et invitante.

Côté design produit, le portfolio comprend un rendu éclairé en studio d'un flacon de parfum 'Marouan', montrant la capacité à gérer des matériaux réfléchissants complexes et des formes fluides. De plus, un rendu de montre de haute qualité avec un bracelet en cuir démontre une modélisation de surface dure de précision.`,
    image: buildingRender,
    images: [buildingRender, kozina5, kozina7, kozina8, parfum, watch],
    technologies: ["Blender", "Cycles Rendering", "PBR Texturing", "Interior Lighting", "Studio Lighting", "High-poly Modeling"],
    github: "https://github.com/marouan-taleb",
    featured: true,
    category: "3D & Créatif",
    challenges: [
      "Atteindre le photoréalisme dans des scènes d'intérieur complexes",
      "Équilibrer l'éclairage pour les cuisines lumineuses et les salles de bains sombres",
      "Créer des détails de surface dure réalistes pour de petits objets",
      "Gérer les réflexions et réfractions complexes dans les matériaux en verre"
    ],
    solutions: [
      "Utilisation du moteur de rendu Cycles avec des matériaux PBR",
      "Mise en œuvre d'un mélange de lumières HDRi et de zone",
      "Utilisation de techniques de modélisation high-poly",
      "Utilisation de nœuds de shader avancés pour simuler le verre et les liquides"
    ],
    features: [
      "Visualisation architecturale",
      "Rendu de produit",
      "Conception d'éclairage",
      "Création de matériaux",
      "Préparation à l'animation",
      "Flux de travail de modélisation propre"
    ]
  },
];

export const projectsAr: Project[] = [
  {
    id: "medimar-health-platform",
    title: "منصة ماديمار الصحية",
    description: "تطبيق ويب حديث وآمن وذك يجسد الفجوة بين المرضى ومقدمي الرعاية الصحية.",
    fullDescription: `منصة ماديمار الصحية هي تطبيق ويب حديث وآمن وذك يجسد الفجوة بين المرضى ومقدمي الرعاية الصحية. تم تصميمه كحل متكامل، حيث يركز على إدارة السجلات الطبية، وجدولة المواعيد، وتتبع الصحة في الوقت الفعلي، مع دمج التشخيصات المدعومة بالذكاء الاصطناعي لدعم القرارات الطبية المستنيرة.

الميزات الرئيسية:
- **مصادقة المستخدم ولوحات المعلومات**: لوحات معلومات مخصصة وآمنة للمرضى والأطباء.
- **مساعد التشخيص بالذكاء الاصطناعي**: مساعد مدعوم بالذكاء الاصطناعي يحلل الأعراض لتقديم رؤى أولية.
- **إدارة المستندات الطبية**: تحميل وتخزين السجلات الطبية بشكل آمن.
- **تتبع الصحة في الوقت الفعلي**: تصور المقاييس الصحية مثل مؤشر كتلة الجسم وضغط الدم.
- **إدارة الملف الشخصي**: ملفات تعريف مفصلة للمرضى والأطباء.

لماذا هو قيم:
يوضح هذا المشروع تقاطع التطوير المتكامل، وتكامل الذكاء الاصطناعي، وتكنولوجيا الرعاية الصحية.`,
    image: medimarDashboard,
    images: [medimarDashboard, medimarSummary, medimarAppointments, medimarLabResults, medimarChat],
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "PHP 7.4+", "Oracle XE", "Docker", "OpenRouter AI"],
    github: "https://github.com/Marouan-TALEB/Medimar_health_project",
    featured: true,
    category: "Full Stack & AI",
    challenges: [
      "دمج الذكاء الاصطناعي لاقتراحات التشخيص في الوقت الفعلي",
      "ضمان التحكم الآمن في الوصول القائم على الأدوار",
      "إدارة علاقات قاعدة البيانات المعقدة",
      "تصور البيانات الصحية بفعالية"
    ],
    solutions: [
      "استخدام OpenRouter AI API للاقتراحات المدركة للسياق",
      "تطبيق إدارة جلسة قوية والتحقق من صحة البيانات",
      "تصميم مخطط قاعدة بيانات موحد في Oracle XE",
      "استخدام مكتبات الرسوم البيانية التفاعلية"
    ],
    features: [
      "مساعد التشخيص بالذكاء الاصطناعي",
      "لوحات معلومات قائمة على الأدوار",
      "إدارة المستندات الطبية",
      "تتبع الصحة في الوقت الفعلي",
      "مصادقة آمنة"
    ]
  },

  {
    id: "nlp-essentials",
    title: "أساسيات معالجة اللغة الطبيعية (NLP)",
    description:
      "مشروع عملي شامل يغطي سير عمل NLP بالكامل، من المعالجة المسبقة للنص إلى نماذج المحولات المتقدمة. يربط النظرية بالتنفيذ الواقعي.",
    fullDescription: `يعمل هذا المشروع كتنفيذ عملي شامل لأساسيات معالجة اللغة الطبيعية (NLP). تم تصميمه كمورد تعليمي منظم يمر عبر خط أنابيب NLP بالكامل، مما يجعل المفاهيم المعقدة سهلة الوصول وقابلة للتنفيذ.

يغطي العمل كل مرحلة حرجة من مراحل NLP، بدءًا من تقنيات المعالجة المسبقة للنص الأساسية مثل الترميز، وإزالة الكلمات التوقف، والجذع، والليماتية. يتقدم إلى طرق استخراج الميزات بما في ذلك Bag-of-Words و TF-IDF و N-grams، مما يوفر الأساس لنماذج التعلم الآلي.

يتم استكشاف الموضوعات المتقدمة بعمق، بما في ذلك وضع علامات جزء من الكلام (POS) باستخدام spaCy، ونمذجة الموضوع باستخدام LDA و LSA، وتحليل المشاعر باستخدام مجموعة متنوعة من الأساليب.`,
    image: nlpEssentials,
    technologies: ["Python", "NLTK", "spaCy", "Scikit-learn", "Gensim", "TextBlob", "Transformers (HuggingFace)"],
    github: "https://github.com/Marouan-TALEB/NLP",
    featured: true,
    category: "علوم البيانات و NLP",
    challenges: [
      "تبسيط مفاهيم NLP المعقدة لجمهور واسع",
      "اختيار التوازن الصحيح بين الطرق الكلاسيكية والتعلم العميق الحديث",
      "تصميم خط أنابيب عام ومفيد عمليًا",
      "ضمان أن تكون أمثلة التعليمات البرمجية واضحة وقابلة للتكرار وفعالة"
    ],
    solutions: [
      "اعتماد تقدم تدريجي مع تفسيرات واضحة وخالية من المصطلحات",
      "الجمع بين التقنيات الأساسية ونماذج المحولات المتطورة",
      "توفير مقتطفات تعليمات برمجية معيارية يمكن تكييفها بسهولة",
      "تضمين خط أنابيب مصغر كامل وقابل للتشغيل لإظهار التطبيق الواقعي"
    ],
    features: [
      "تفسيرات واضحة للمبتدئين",
      "خط أنابيب عملي من البداية إلى النهاية",
      "مقتطفات التعليمات البرمجية لكل مفهوم",
      "مزيج متوازن من النظرية والأمثلة العملية",
      "هيكل معياري يغطي نظام NLP البيئي بالكامل",
      "تغطية شاملة من المعالجة المسبقة إلى المحولات"
    ]
  },
  {
    id: "python-masterclass",
    title: "دورة إتقان بايثون: 100 يوم من البرمجة",
    description:
      "رحلة شاملة عبر 100 يوم من برمجة بايثون، لإتقان كل شيء من بناء الجملة الأساسي إلى تطوير الويب المتقدم وعلوم البيانات.",
    fullDescription: `يمثل هذا المشروع رحلة صارمة لمدة 100 يوم عبر لغة برمجة بايثون، مما يدل على إتقان كامل لنظامها البيئي. إنه بمثابة شهادة على التعلم المنضبط والتطبيق العملي عبر مجموعة واسعة من المجالات.

يبدأ المنهج بالأساسيات - المتغيرات، والحلقات، والوظائف، والبرمجة الشيئية (OOP) - لبناء أساس متين. ثم يتقدم إلى مواضيع متوسطة مثل معالجة الملفات (CSV، JSON)، وإدارة الأخطاء، والعمل مع المكتبات الخارجية.

يعرض المحفظة تطبيقات متنوعة بما في ذلك:
- **تطوير الويب**: بناء مواقع ويب ديناميكية وواجهات برمجة تطبيقات RESTful باستخدام Flask و Django.
- **الأتمتة والبرمجة النصية**: إنشاء روبوتات ونصوص لأتمتة المهام اليومية، بما في ذلك كشط الويب باستخدام Selenium و BeautifulSoup.
- **تطوير واجهة المستخدم الرسومية**: تصميم تطبيقات سطح المكتب باستخدام Tkinter ورسومات Turtle.
- **علوم البيانات**: تحليل وتصور البيانات باستخدام Pandas و NumPy و Matplotlib.
- **تطوير الألعاب**: إنشاء ألعاب تفاعلية مثل Snake و Pong و Turtle Crossing.`,
    image: pythonProject,
    technologies: ["Python", "Flask", "Django", "Selenium", "Pandas", "NumPy", "Tkinter", "BeautifulSoup", "APIs"],
    github: "https://github.com/Marouan-TALEB/Python",
    featured: true,
    category: "تطوير البرمجيات",
    challenges: [
      "الحفاظ على الاتساق على مدار 100 يوم من البرمجة المستمرة",
      "إتقان مكتبات وأطر عمل متنوعة بنماذج مختلفة",
      "تصحيح المنطق المعقد في تطوير الألعاب وكشط الويب",
      "نشر تطبيقات الويب في بيئات الإنتاج"
    ],
    solutions: [
      "اعتماد نهج معياري لتقسيم المشاريع المعقدة إلى مهام يومية يمكن إدارتها",
      "استخدام الوثائق الرسمية وموارد المجتمع للتغلب على العقبات التقنية",
      "تطبيق اختبارات صارمة ومعالجة الأخطاء لتطبيقات قوية",
      "بناء محفظة متنوعة من أكثر من 100 مشروع صغير يوضح التنوع"
    ],
    features: [
      "100+ مشروع صغير",
      "روبوتات كشط الويب",
      "لوحات معلومات تحليل البيانات",
      "تطبيقات واجهة المستخدم الرسومية لسطح المكتب",
      "تطوير ألعاب ثنائية الأبعاد",
      "تكامل RESTful API"
    ]
  },
  {
    id: "proxmox-virtualization-lab",
    title: "مختبر المحاكاة الافتراضية Proxmox",
    description:
      "بنية تحتية كاملة للمختبر المنزلي على Proxmox VE مع العديد من الأجهزة الافتراضية والحاويات. يتضمن Active Directory، ونسخ احتياطية آلية لنظام Linux، وبيئات Docker، وتقسيم الشبكة باستخدام شبكات VLAN.",
    fullDescription: `يمثل مختبر المحاكاة الافتراضية Proxmox هذا بنية تحتية شاملة للمختبر المنزلي تعكس البيئات على مستوى المؤسسة. تم بناء المختبر على Proxmox VE، ويستضيف العديد من الأجهزة الافتراضية وحاويات LXC، مما يوفر منصة للتعلم والاختبار والتطوير.

تتضمن البنية التحتية خادم Windows يعمل بكامل طاقته مع Active Directory لإدارة الهوية، والعديد من خوادم Linux التي تشغل خدمات مختلفة، وبيئات Docker للتطبيقات المعبأة في حاويات. يضمن تقسيم الشبكة باستخدام شبكات VLAN العزل المناسب بين مستويات الخدمة المختلفة.

تحمي حلول النسخ الاحتياطي الآلي جميع البيانات الهامة، مع لقطات مجدولة ونسخ متماثل خارج الموقع. يعمل المختبر كأرضية اختبار لمفاهيم الشبكات، وتكوينات الأمان، وأفضل ممارسات إدارة النظام.`,
    image: projectChatbot,
    technologies: ["Proxmox", "Linux", "Docker", "Active Directory", "Networking", "VLAN", "Bash"],
    github: "https://github.com/Marouan-TALEB/Home-Lab-Proxmox.git",
    demo: "#",
    featured: true,
    category: "البنية التحتية",
    challenges: [
      "موارد الأجهزة المحدودة للعديد من الأجهزة الافتراضية",
      "طوبولوجيا الشبكة المعقدة مع شبكات VLAN",
      "ضمان التوافر العالي للخدمات الأساسية",
      "أتمتة مهام الصيانة الروتينية"
    ],
    solutions: [
      "تخصيص الموارد الأمثل مع الحاويات حيثما أمكن ذلك",
      "تكوين المحولات المدارة مع وضع علامات VLAN المناسبة",
      "تطبيق التجميع وتجاوز الفشل للأجهزة الافتراضية الأساسية",
      "تطوير نصوص Bash للنسخ الاحتياطي والتحديثات الآلية"
    ],
    features: [
      "مجموعة Proxmox متعددة الأجهزة الافتراضية",
      "مجال Active Directory",
      "تجزئة شبكة VLAN",
      "نظام نسخ احتياطي آلي",
      "استضافة حاويات Docker",
      "المراقبة باستخدام Grafana/Prometheus"
    ]
  },
  {
    id: "3d-modeling-animation",
    title: "النمذجة والرسوم المتحركة ثلاثية الأبعاد",
    description:
      "مجموعة احترافية من التصورات المعمارية وعروض المنتجات التي تم إنشاؤها في Blender و Cycles، وتتميز بتصميمات داخلية واقعية ونمذجة دقيقة للأسطح الصلبة.",
    fullDescription: `يعرض قسم المحفظة هذا مجموعة متنوعة من الأعمال ثلاثية الأبعاد التي تتراوح من التصور المعماري إلى عرض المنتجات الراقية. توضح المشاريع إتقان Blender ومحرك العرض Cycles، مع التركيز على الواقعية والتركيب ودقة المواد.

تتميز المجموعة بالعديد من عروض المطبخ الحديثة، المصممة بالكامل مع التركيز على الإضاءة الواقعية ومواد PBR. يكتمل المظهر الأبيض والخشبي بأجهزة مفصلة وإعداد طاولة بار، مما يخلق جوًا نظيفًا وجذابًا.

على جانب تصميم المنتج، تتضمن المحفظة عرضًا مضاءً في الاستوديو لزجاجة عطر 'Marouan'، مما يوضح القدرة على التعامل مع المواد العاكسة المعقدة والأشكال السائلة. بالإضافة إلى ذلك، يوضح عرض ساعة عالي الجودة بحزام جلدي نمذجة دقيقة للأسطح الصلبة واستخدام عمق المجال لإنشاء مظهر سينمائي.`,
    image: buildingRender,
    images: [buildingRender, kozina5, kozina7, kozina8, parfum, watch],
    technologies: ["Blender", "Cycles Rendering", "PBR Texturing", "Interior Lighting", "Studio Lighting", "High-poly Modeling"],
    github: "https://github.com/marouan-taleb",
    featured: true,
    category: "ثلاثي الأبعاد وإبداعي",
    challenges: [
      "تحقيق الواقعية في المشاهد الداخلية المعقدة",
      "موازنة الإضاءة للمطابخ الساطعة والحمامات المزاجية",
      "إنشاء تفاصيل واقعية للأسطح الصلبة للأشياء الصغيرة مثل الساعات",
      "التعامل مع الانعكاسات والانكسارات المعقدة في المواد الزجاجية"
    ],
    solutions: [
      "استخدام محرك عرض Cycles مع مواد PBR لتفاعل دقيق للضوء",
      "تطبيق مزيج من مصابيح HDRi والمنطقة للإضاءة الطبيعية",
      "استخدام تقنيات النمذجة عالية التعدد للدقة والتفاصيل",
      "استخدام عقد تظليل متقدمة لمحاكاة خصائص الزجاج والسوائل الواقعية"
    ],
    features: [
      "التصور المعماري",
      "عرض المنتج",
      "تصميم الإضاءة",
      "إنشاء المواد",
      "الاستعداد للرسوم المتحركة",
      "سير عمل نمذجة نظيف"
    ]
  },
];

export const getProjects = (language: Language = "en"): Project[] => {
  switch (language) {
    case "fr":
      return projectsFr;
    case "ar":
      return projectsAr;
    default:
      return projectsEn;
  }
};

export const getProjectById = (id: string, language: Language = "en"): Project | undefined => {
  const projects = getProjects(language);
  return projects.find(project => project.id === id);
};
