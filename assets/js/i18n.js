(function () {
  "use strict";

  const storageKey = "geraud-portfolio-language";
  const translations = {
    "Home": "Accueil",
    "About": "À propos",
    "Skills": "Compétences",
    "Resume": "Parcours",
    "Projects": "Projets",
    "Research": "Recherche",
    "Contact": "Contact",
    "Services": "Services",
    "Project Details": "Détails des projets",
    "Géraud Ogounchi | Data Scientist & AI Researcher": "Géraud Ogounchi | Data Scientist et chercheur en IA",
    "Projects – Géraud Ogounchi": "Projets – Géraud Ogounchi",
    "Research – Géraud Ogounchi": "Recherche – Géraud Ogounchi",
    "Services – Géraud Ogounchi": "Services – Géraud Ogounchi",
    "I'm a": "Je suis",
    "Data Scientist": "Data scientist",
    "AI Researcher": "Chercheur en IA",
    "ML Engineer": "Ingénieur en ML",
    "Mathematical Modeler": "Modélisateur mathématique",
    "Download CV": "Télécharger le CV",
    "View Projects": "Voir les projets",
    "Master's student in Data Science at AIMS Senegal, building practical AI at the intersection of rigorous mathematics and real-world impact.": "Étudiant en master de science des données à AIMS Sénégal, je développe une IA appliquée à la croisée des mathématiques rigoureuses et des enjeux concrets.",
    "I am a Master's student in Data Science at AIMS Senegal with a background in mathematics, statistics and machine learning. My work focuses on practical AI for NLP, speech recognition, clinical intelligence and local-language technologies. I apply machine learning and mathematical modeling to real-world problems in Africa and am seeking an internship, research project or PhD.": "Je suis étudiant en master de science des données à AIMS Sénégal, avec une formation en mathématiques, statistique et apprentissage automatique. Je travaille sur des applications concrètes de l’IA en TAL, reconnaissance vocale, intelligence clinique et technologies des langues locales. J’applique l’apprentissage automatique et la modélisation mathématique à des problèmes réels en Afrique et recherche un stage, un projet de recherche ou une thèse de doctorat.",
    "Degree": "Formation",
    "Master's in Data Science / ML / Statistics, AIMS Senegal": "Master en science des données / ML / statistique, AIMS Senegal",
    "Location": "Localisation",
    "Nationality": "Nationalité",
    "Beninese": "Béninois",
    "Email": "E-mail",
    "Status": "Disponibilité",
    "Open to internships, research and PhD opportunities": "Ouvert aux stages, projets de recherche et doctorats",
    "Years": "Années",
    "in Mathematics & Data Science": "en mathématiques et science des données",
    "in AI, ML & Applied Mathematics": "en IA, apprentissage automatique et mathématiques appliquées",
    "Technologies": "Technologies",
    "Python, PyTorch, R, SQL & more": "Python, PyTorch, R, SQL et autres",
    "Languages": "Langues",
    "French · English · Goun": "Français · Anglais · Goun",
    "Technical toolkit built across mathematics, machine learning research, and software engineering.": "Compétences techniques développées en mathématiques, recherche en apprentissage automatique et ingénierie logicielle.",
    "Programming & Tools": "Programmation et outils",
    "Machine Learning & AI": "Apprentissage automatique et IA",
    "Computer Vision (CNNs, EfficientNet)": "Vision par ordinateur (CNN, EfficientNet)",
    "Deep Learning": "Apprentissage profond",
    "Predictive Modeling": "Modélisation prédictive",
    "Data Mining": "Exploration de données",
    "Object Detection": "Détection d’objets",
    "Real-Time Inference": "Inférence en temps réel",
    "Mathematics & Theory": "Mathématiques et théorie",
    "Statistics & Probability": "Statistique et probabilités",
    "Combinatorial Optimization": "Optimisation combinatoire",
    "Asymptotic Analysis": "Analyse asymptotique",
    "PDE Heat Equation": "EDP : équation de la chaleur",
    "Submodular Functions": "Fonctions sous-modulaires",
    "Linear Algebra": "Algèbre linéaire",
    "French Native": "Français — langue maternelle",
    "English Professional": "Anglais — niveau professionnel",
    "Goun Native": "Goun — langue maternelle",
    "Resume": "Parcours",
    "From fundamental mathematics in Benin to applied AI research at AIMS Senegal.": "Des mathématiques fondamentales au Bénin à la recherche en IA appliquée à AIMS Sénégal.",
    "Education": "Formation",
    "Master's in Data Science / Machine Learning / Statistics": "Master en science des données / apprentissage automatique / statistique",
    "Present": "Aujourd’hui",
    "African Institute for Mathematical Sciences (AIMS) — Senegal": "African Institute for Mathematical Sciences (AIMS) — Senegal",
    "Mbour, Senegal. Statistical modeling, deep learning and applied machine learning.": "Mbour, Senegal. Modélisation statistique, apprentissage profond et apprentissage automatique appliqué.",
    "Master 2 — Fundamental Mathematics & Applications": "Master 2 — Mathématiques fondamentales et applications",
    "Institute of Mathematics and Physical Sciences (IMSP) — Benin": "Institute of Mathematics and Physical Sciences (IMSP) — Benin",
    "Thesis: asymptotic behavior of the Heat Equation in ℝ": "Mémoire : comportement asymptotique de l’équation de la chaleur dans ℝ",
    "— convergence theory with direct links to score-based generative models.": "— théorie de la convergence et liens avec les modèles génératifs fondés sur le score.",
    "Bachelor's in Mathematics & Computer Science": "Licence en mathématiques et informatique",
    "Institution to be completed — Benin": "Établissement à compléter — Benin",
    "Experience": "Expérience",
    "2025 – Present": "2025 – Aujourd’hui",
    "July 2026 – Present": "Juillet 2026 – aujourd’hui",
    "August – September 2024": "Août – septembre 2024",
    "September 2022 – Present": "Septembre 2022 – aujourd’hui",
    "2021 – 2022": "2021 – 2022",
    "AI / Data Science Intern": "Stagiaire en IA / science des données",
    "Togo AI Lab": "Togo AI Lab",
    "Building a clinical intelligence pipeline for transcription, medical-document OCR, normalization and medical named-entity extraction. 52/52 unique documents processed successfully.": "Développement d’un pipeline d’intelligence clinique pour la transcription, l’OCR de documents médicaux, la normalisation et l’extraction d’entités médicales. 52/52 documents uniques traités avec succès.",
    "Data Science Intern": "Stagiaire en science des données",
    "CaSEG Togo": "CaSEG Togo",
    "Prepared data, performed exploratory analysis and built classification models for tax-fraud detection using R and LightGBM.": "Préparation des données, analyse exploratoire et modèles de classification pour la détection de fraude fiscale avec R et LightGBM.",
    "Mathematics Teacher": "Professeur de mathématiques",
    "Schools in Benin": "Établissements scolaires au Bénin",
    "Teaching and mentoring in mathematics, LaTeX and structured problem solving.": "Enseignement et accompagnement en mathématiques, LaTeX et résolution méthodique de problèmes.",
    "Full details — education, experience & certifications": "Détails du parcours, de l’expérience et des certifications",
    "Research & Achievements": "Recherche et distinctions",
    "Academic work and research directions connecting mathematical foundations with responsible AI.": "Travaux universitaires et axes de recherche reliant les fondements mathématiques à une IA responsable.",
    "Selected for the project": "Sélectionné pour le projet",
    "at the University of Oxford.": "at the University of Oxford.",
    "IMSP Master's Thesis": "Mémoire de master à l’IMSP",
    "Long-time asymptotics of the heat equation in R": "Comportement asymptotique en temps long de l’équation de la chaleur dans R",
    "via Fourier analysis": "par l’analyse de Fourier",
    ", studies convergence toward a Gaussian profile as time tends to infinity, together with convergence rates under finite moment conditions.": ", étudie la convergence vers un profil gaussien lorsque le temps tend vers l’infini, ainsi que les taux de convergence sous des conditions de moments finis.",
    ", including convergence toward a Gaussian profile and convergence rates.": ", portant notamment sur la convergence vers un profil gaussien et les taux de convergence.",
    "Read the thesis PDF": "Lire le mémoire en PDF",
    "Research interests": "Axes de recherche",
    "NLP, retrieval-augmented generation, speech recognition, clinical AI and local-language technologies.": "TAL, génération augmentée par récupération, reconnaissance vocale, IA clinique et technologies des langues locales.",
    "Certification:": "Certification :",
    "Prompt Engineering / Generative AI (2026). Provider and link to be added.": "Certification Prompt Engineering / Generative AI (2026) : organisme et lien à compléter.",
    "Selected AI systems and research projects with measurable outcomes. Links are added only when publicly confirmed.": "Sélection de systèmes d’IA et de projets de recherche aux résultats mesurables. Les liens ne seront ajoutés qu’après confirmation de leur disponibilité publique.",
    "All": "Tous",
    "AI & Deep Learning": "IA et apprentissage profond",
    "Professional": "Professionnel",
    "Clinical AI · 2026": "IA clinique · 2026",
    "Clinical Intelligence System": "Système d’intelligence clinique",
    "Clinical Intelligence System · 2026": "Système d’intelligence clinique · 2026",
    "Togo AI Lab pipeline for clinical transcription, medical-document OCR, normalization and medical NER. 52/52 unique documents processed successfully.": "Pipeline de Togo AI Lab pour la transcription clinique, l’OCR médical, la normalisation et la reconnaissance d’entités médicales. 52/52 documents uniques traités avec succès.",
    "Links coming soon": "Liens à venir",
    "Links coming soon.": "Liens à venir.",
    "Speech AI · 2026": "IA vocale · 2026",
    "French Medical Speech Recognition": "Reconnaissance vocale médicale en français",
    "French Medical Speech Recognition · 2026": "Reconnaissance vocale médicale en français · 2026",
    "Nemotron-based medical ASR: 1,428 training examples (3.29 h), 372 validation examples (0.83 h), and 570 medical recordings for evaluation.": "Reconnaissance vocale médicale basée sur Nemotron : 1,428 exemples d’entraînement (3.29 h), 372 exemples de validation (0.83 h) et 570 enregistrements médicaux pour l’évaluation.",
    "NLP · 2026": "TAL · 2026",
    "Fake News Detection with NLP": "Détection de fausses informations par TAL",
    "Fake News Detection with NLP · 2026": "Détection de fausses informations par TAL · 2026",
    "WELFake benchmark with 72,134 articles: TF-IDF + Logistic Regression reached F1 95.77%; LSTM reached F1 94.01%. DistilBERT and Gradio were also explored.": "Évaluation sur WELFake (72,134 articles) : TF-IDF + régression logistique obtient un F1 de 95.77% ; le LSTM obtient un F1 de 94.01%. DistilBERT et Gradio ont également été explorés.",
    "Logistic Regression": "Régression logistique",
    "RAG · 2026": "RAG · 2026",
    "RAG for Scientific Documents": "RAG pour des documents scientifiques",
    "RAG for Scientific Documents · 2026": "RAG pour des documents scientifiques · 2026",
    "Retrieval-augmented generation over 120 arXiv articles. Groundedness improved from 0.072 without RAG to 0.320 with RAG.": "Génération augmentée par récupération sur 120 articles arXiv. Le score d’ancrage passe de 0.072 sans RAG à 0.320 avec RAG.",
    "Embeddings": "Représentations vectorielles",
    "Local Language AI · 2026": "IA pour les langues locales · 2026",
    "Prototype for sign transcription, translation, generation and document search using multilingual speech, translation and retrieval components.": "Prototype de transcription, traduction et génération en langue des signes, ainsi que de recherche documentaire, avec des composants vocaux multilingues et de récupération d’information.",
    "iLearning SignAI · 2026": "iLearning SignAI · 2026",
    "View More": "En savoir plus",
    "Medical AI": "IA médicale",
    "IMSP Benin": "IMSP Benin",
    "~92% accuracy": "~92% de précision",
    "AI · Medical Vision": "IA · vision médicale",
    "Brain Tumor MRI Classification": "Classification d’IRM de tumeurs cérébrales",
    "EfficientNet-B0 on 7,023 MRI images across 4 tumor classes. End-to-end competition pipeline with RSA-encrypted submissions and GitHub Actions CI/CD.": "EfficientNet-B0 sur 7,023 images IRM réparties en 4 classes de tumeurs. Pipeline complet de compétition avec soumissions chiffrées RSA et CI/CD via GitHub Actions.",
    "AI · Optimization": "IA · optimisation",
    "Air Quality & Optimal Sensor Placement": "Qualité de l’air et positionnement optimal de capteurs",
    "Submodular optimization on sensors.AFRICA data achieving 86% cost reduction in sensor deployment for smart city air quality forecasting.": "Optimisation sous-modulaire sur les données sensors.AFRICA, avec une réduction de 86% du coût de déploiement des capteurs pour la prévision de la qualité de l’air en ville intelligente.",
    "Submodular Opt.": "Optimisation sous-modulaire",
    "Environmental AI": "IA environnementale",
    "86% cost ↓": "86% de réduction des coûts",
    "Finance · Mathematics": "Finance · mathématiques",
    "Portfolio Optimization Dashboard": "Tableau de bord d’optimisation de portefeuille",
    "Interactive dashboard implementing Modern Portfolio Theory with Monte Carlo simulation and Sharpe Ratio maximization on real market data via yFinance.": "Tableau de bord interactif fondé sur la théorie moderne du portefeuille, la simulation Monte-Carlo et la maximisation du ratio de Sharpe à partir de données de marché via yFinance.",
    "Modern Portfolio Theory": "Théorie moderne du portefeuille",
    "Modern Portfolio Theory (MPT)": "Théorie moderne du portefeuille (MPT)",
    "Monte Carlo simulation": "Simulation de Monte-Carlo",
    "Monte Carlo": "Monte-Carlo",
    "Sharpe Ratio": "Ratio de Sharpe",
    "AI · Engineering": "IA · ingénierie",
    "Interactive Data Application": "Application interactive de données",
    "Real-time data collection and visualization dashboard built with Streamlit. Fully deployed and accessible online for live data exploration.": "Tableau de bord de collecte et de visualisation des données en temps réel avec Streamlit, déployé en ligne pour explorer des données en direct.",
    "Real-time viz": "Visualisation en temps réel",
    "Deployed": "Déployé",
    "Live Demo": "Démo en ligne",
    "Pure Mathematics": "Mathématiques fondamentales",
    "Master's Thesis — Heat Equation in ℝᴺ": "Mémoire de master — équation de la chaleur dans ℝᴺ",
    "Asymptotic analysis of the Heat Equation in ℝᴺ. Convergence theory establishing mathematical foundations for score-based generative models.": "Analyse asymptotique de l’équation de la chaleur dans ℝᴺ. Théorie de la convergence et fondements mathématiques pour les modèles génératifs fondés sur le score.",
    "Diffusion Models": "Modèles de diffusion",
    "Read PDF": "Lire le PDF",
    "Professional · Research": "Professionnel · recherche",
    "Statistical Research Internship — CaSEG": "Stage de recherche statistique — CaSEG",
    "Statistical models for economic development analysis applied to SMEs in Togo. Structured institutional research reports delivered to stakeholders.": "Modèles statistiques appliqués à l’analyse du développement économique des PME au Togo. Rédaction de rapports structurés pour les parties prenantes.",
    "Statistical Modeling": "Modélisation statistique",
    "Economic Analysis": "Analyse économique",
    "Applied Stats": "Statistique appliquée",
    "Applied Mathematics": "Mathématiques appliquées",
    "Graph Theory & Optimization": "Théorie des graphes et optimisation",
    "Combinatorial optimization and scheduling algorithms grounded in graph theory. Applications to NP-hard scheduling and resource allocation problems.": "Optimisation combinatoire et algorithmes d’ordonnancement fondés sur la théorie des graphes, appliqués à des problèmes NP-difficiles d’ordonnancement et d’allocation de ressources.",
    "Combinatorial Opt.": "Optimisation combinatoire",
    "Scheduling": "Ordonnancement",
    "Graph Theory": "Théorie des graphes",
    "Applied Math": "Mathématiques appliquées",
    "AI · Computer Vision": "IA · vision par ordinateur",
    "Real-Time Traffic Detection": "Détection du trafic en temps réel",
    "Computer vision system for real-time object detection and traffic monitoring. Designed for embedded inference on live video streams.": "Système de vision par ordinateur pour la détection d’objets et la surveillance du trafic en temps réel, conçu pour l’inférence embarquée sur des flux vidéo.",
    "Computer Vision": "Vision par ordinateur",
    "Real-time": "Temps réel",
    "AI · Deep Learning": "IA · apprentissage profond",
    "Object Detection — PyTorch & TensorFlow": "Détection d’objets — PyTorch et TensorFlow",
    "Comparative architecture experiments for object detection using PyTorch and TensorFlow. Benchmarked multiple state-of-the-art detector architectures.": "Expériences comparatives d’architectures de détection d’objets avec PyTorch et TensorFlow, avec évaluation de plusieurs architectures récentes.",
    "TensorFlow": "TensorFlow",
    "Architecture": "Architecture",
    "AI · Competitive ML": "IA · compétition de ML",
    "Deep Learning Competition": "Compétition d’apprentissage profond",
    "Competitive machine learning notebooks and models for AI challenges. Predictive modeling and architecture optimization for benchmark datasets.": "Notebooks et modèles d’apprentissage automatique pour des défis d’IA, avec modélisation prédictive et optimisation d’architectures sur des jeux de référence.",
    "Competitive ML": "Compétition de ML",
    "Notebooks": "Notebooks",
    "Open to internship opportunities, research collaboration, and applied AI roles worldwide.": "Ouvert aux stages, collaborations de recherche et postes en IA appliquée dans le monde entier.",
    "Lomé, Togo — open to national and international mobility, remote & on-site opportunities": "Lomé, Togo — mobile au niveau national et international, à distance ou en présentiel",
    "LinkedIn": "LinkedIn",
    "Name": "Nom",
    "Subject": "Objet",
    "Message": "Message",
    "Sending…": "Envoi en cours…",
    "Message sent  thank you!": "Message envoyé, merci !",
    "Message sent thank you!": "Message envoyé, merci !",
    "Send Message": "Envoyer le message",
    "All Rights Reserved": "Tous droits réservés",
    "My Research & Projects": "Mes projets et travaux de recherche",
    "Selected projects spanning clinical AI, speech recognition, NLP, retrieval-augmented generation and local-language technologies.": "Sélection de projets en IA clinique, reconnaissance vocale, TAL, génération augmentée par récupération et technologies des langues locales.",
    "Togo AI Lab pipeline for transcription, medical OCR, normalization and medical NER.": "Pipeline de Togo AI Lab pour la transcription, l’OCR médical, la normalisation et la reconnaissance d’entités médicales.",
    "52/52": "52/52",
    "unique documents processed successfully.": "documents uniques traités avec succès.",
    "Nemotron-based ASR with 1,428 training examples (3.29 h), 372 validation examples (0.83 h) and 570 evaluation recordings.": "Reconnaissance vocale basée sur Nemotron, avec 1,428 exemples d’entraînement (3.29 h), 372 exemples de validation (0.83 h) et 570 enregistrements d’évaluation.",
    "WELFake (72,134 articles): TF-IDF + Logistic Regression achieved F1 95.77%; LSTM achieved F1 94.01%. DistilBERT and Gradio were also explored.": "WELFake (72,134 articles) : TF-IDF + régression logistique obtient un F1 de 95.77% ; le LSTM obtient un F1 de 94.01%. DistilBERT et Gradio ont également été explorés.",
    "Grounded generation over 120 arXiv articles, improving groundedness from 0.072 without RAG to 0.320 with RAG.": "Génération ancrée sur 120 articles arXiv, avec un score passant de 0.072 sans RAG à 0.320 avec RAG.",
    "Local-language AI prototype for sign transcription, translation, generation and research-document search.": "Prototype d’IA pour les langues locales : transcription, traduction et génération en langue des signes, et recherche de documents scientifiques.",
    "Project Information": "Informations sur le projet",
    "Year": "Année",
    "Type": "Type",
    "Master's Thesis": "Mémoire de master",
    "Institution": "Établissement",
    "Field": "Domaine",
    "Partial Differential Equations · Mathematical Analysis": "Équations aux dérivées partielles · analyse mathématique",
    "Document": "Document",
    "View Thesis": "Consulter le mémoire",
    "Analysis": "Analyse",
    "PDEs": "EDP",
    "Functional Analysis": "Analyse fonctionnelle",
    "Asymptotic Behavior and Self-Similar Profiles of the Heat Equation in R": "Comportement asymptotique et profils auto-similaires de l’équation de la chaleur dans R",
    "This thesis studies the long-time behavior of solutions to the classical heat equation in R": "Ce mémoire étudie le comportement en temps long des solutions de l’équation classique de la chaleur dans R",
    ". A central result establishes that solutions converge toward a self-similar Gaussian profile as t → ∞ — drawing a striking parallel with the Central Limit Theorem in probability theory.": ". Un résultat central établit la convergence des solutions vers un profil gaussien auto-similaire lorsque t → ∞, en faisant apparaître un parallèle avec le théorème central limite en probabilités.",
    "Convergence rates of order t": "Des taux de convergence de l’ordre de t",
    "in L": "dans L",
    "and t": "et t",
    "in higher norms are derived using Fourier analysis and interpolation inequalities. The work rigorously connects PDE asymptotic theory with probabilistic intuition, contributing a formal framework for understanding the \"averaging effect\" of diffusion operators.": "dans des normes supérieures sont établis par analyse de Fourier et inégalités d’interpolation. Ce travail relie la théorie asymptotique des EDP à l’intuition probabiliste et formalise l’effet de moyenne des opérateurs de diffusion.",
    "Download Thesis PDF": "Télécharger le mémoire en PDF",
    "Applied Research Project": "Projet de recherche appliquée",
    "Tools": "Outils",
    "R — Classification Algorithms": "R — algorithmes de classification",
    "Machine Learning · Financial Data Science": "Apprentissage automatique · science des données financières",
    "Decision Trees": "Arbres de décision",
    "Feature Engineering": "Ingénierie des variables",
    "Tax Fraud Detection Using Classification in R": "Détection de fraude fiscale par classification avec R",
    "This project develops a machine learning pipeline to detect potentially fraudulent tax declarations from structured financial and non-financial company data. The work involves feature engineering, class imbalance handling, and comparative evaluation of supervised learning models.": "Ce projet développe un pipeline d’apprentissage automatique pour détecter les déclarations fiscales potentiellement frauduleuses à partir de données structurées d’entreprises. Il comprend l’ingénierie des variables, la gestion du déséquilibre des classes et la comparaison de modèles supervisés.",
    "Classification algorithms including decision trees, logistic regression, and ensemble methods were trained and validated on labeled fiscal datasets. The resulting model identifies suspicious patterns in tax submissions with measurable precision and recall, demonstrating the applicability of ML to financial compliance and fraud prevention.": "Des arbres de décision, une régression logistique et des méthodes d’ensemble ont été entraînés et validés sur des données fiscales étiquetées. Le modèle repère des motifs suspects avec une précision et un rappel mesurables, illustrant l’application du ML à la conformité financière et à la prévention de la fraude.",
    "Professional Internship": "Stage professionnel",
    "Economic Research · Applied Statistics": "Recherche économique · statistique appliquée",
    "View Report": "Consulter le rapport",
    "Statistics": "Statistique",
    "R / Excel": "R / Excel",
    "Data Reporting": "Rapports de données",
    "Research & Statistics Internship at CaSEG, Togo": "Stage en recherche et statistique chez CaSEG, Togo",
    "Carried out at the": "Réalisé au",
    "(CaSEG) in Lomé, Togo, this internship placed me at the intersection of applied statistics and economic development consulting. I supported a team working with governmental and private-sector clients.": "(CaSEG) à Lomé, au Togo, ce stage m’a permis de travailler à l’interface de la statistique appliquée et du conseil en développement économique, auprès de clients publics et privés.",
    "Key contributions included statistical data analysis, exploratory data cleaning and reporting, project design, and monitoring & evaluation activities for SME and SMI portfolios. This experience reinforced my ability to extract actionable insights from real-world datasets and communicate findings clearly to non-technical stakeholders.": "Mes principales contributions : analyse statistique, nettoyage exploratoire et rapports, conception de projets, suivi et évaluation de portefeuilles de PME et PMI. Cette expérience a renforcé ma capacité à tirer des enseignements exploitables de données réelles et à les communiquer clairement à des publics non spécialistes.",
    "Download Internship Report": "Télécharger le rapport de stage",
    "Academic Research Project": "Projet de recherche universitaire",
    "Advanced Geometry · Algebraic Structures": "Géométrie avancée · structures algébriques",
    "Documents": "Documents",
    "Draft": "Brouillon",
    "Final": "Version finale",
    "Differential Geometry": "Géométrie différentielle",
    "Topology": "Topologie",
    "Mathematical Proof": "Démonstration mathématique",
    "Geometry Research Project": "Projet de recherche en géométrie",
    "This academic project explores advanced geometric structures and their algebraic and topological properties. The work investigates the interplay between local geometry and global invariants, building on concepts from differential geometry and topology studied at IMSP.": "Ce projet universitaire étudie des structures géométriques avancées et leurs propriétés algébriques et topologiques. Il explore les liens entre géométrie locale et invariants globaux à partir des notions étudiées à l’IMSP.",
    "Both the working draft and the final polished version are available, offering a transparent view of the mathematical research process — from initial exploration and conjecture through rigorous proof and formal presentation.": "Le brouillon et la version finale sont disponibles ; ils présentent les étapes du travail mathématique, de l’exploration initiale et des conjectures à la démonstration et à la rédaction.",
    "Draft PDF": "Brouillon PDF",
    "Final PDF": "Version finale PDF",
    "Research Project": "Projet de recherche",
    "Discrete Mathematics · Combinatorial Optimization": "Mathématiques discrètes · optimisation combinatoire",
    "Combinatorics": "Combinatoire",
    "Scheduling Algorithms": "Algorithmes d’ordonnancement",
    "Operational Research": "Recherche opérationnelle",
    "Graph Theory & Scheduling": "Théorie des graphes et ordonnancement",
    "This project applies combinatorial mathematics to model and solve concrete planning and scheduling problems. Using graph-theoretic frameworks, the work maps resource allocation and sequencing challenges onto graph structures, enabling the application of known algorithmic solutions from discrete mathematics.": "Ce projet applique les mathématiques combinatoires à des problèmes concrets de planification et d’ordonnancement. La modélisation par graphes représente les contraintes d’allocation et de séquencement afin d’utiliser des méthodes algorithmiques des mathématiques discrètes.",
    "The key contribution is bridging abstract graph theory — including coloring, matching, and flow problems — with practical operational research scenarios, demonstrating how discrete mathematics provides both the language and the tools to formalize and solve real scheduling problems.": "Le travail relie la théorie abstraite des graphes — coloration, couplage et flots — à des situations de recherche opérationnelle, montrant comment les mathématiques discrètes permettent de formaliser et de résoudre des problèmes réels d’ordonnancement.",
    "Interactive Data Science Application": "Application interactive de science des données",
    "Python · Streamlit · yFinance · NumPy · Pandas · Matplotlib": "Python · Streamlit · yFinance · NumPy · Pandas · Matplotlib",
    "Quantitative Finance · Optimization": "Finance quantitative · optimisation",
    "Repository": "Dépôt",
    "View on GitHub": "Voir sur GitHub",
    "NumPy / Pandas": "NumPy / Pandas",
    "This project is a fully interactive financial dashboard built with Streamlit, applying": "Ce projet est un tableau de bord financier interactif réalisé avec Streamlit, qui applique la",
    "to optimize stock portfolio allocation using real market data fetched from Yahoo Finance. The core objective is to find the asset weights that maximize the": "pour optimiser la répartition d’un portefeuille d’actions à partir de données réelles de Yahoo Finance. L’objectif principal est de trouver les pondérations qui maximisent le",
    "— the canonical measure of risk-adjusted return — defined as:": "— mesure de référence du rendement ajusté au risque — défini comme suit :",
    "Sharpe Ratio = (Expected Return − Risk-Free Rate) / Portfolio Volatility": "Ratio de Sharpe = (rendement attendu − taux sans risque) / volatilité du portefeuille",
    "The dashboard runs a": "Le tableau de bord exécute une",
    "simulation": "simulation",
    "over thousands of random portfolio weight combinations, computing expected return, volatility (via the covariance matrix of asset returns), and Sharpe Ratio for each. The efficient frontier is then visualized, and the optimal allocation — the portfolio sitting at the frontier's peak — is highlighted and returned to the user.": "sur des milliers de combinaisons aléatoires de pondérations, et calcule pour chacune le rendement attendu, la volatilité et le ratio de Sharpe. La frontière efficiente est visualisée et l’allocation optimale est mise en évidence.",
    "Key features include live stock data retrieval, interactive asset selection, full covariance-based risk decomposition, and allocation visualization charts — making sophisticated quantitative finance accessible through a clean, user-friendly interface.": "Les fonctionnalités incluent la récupération de données boursières en direct, la sélection interactive d’actifs, la décomposition du risque par covariance et des graphiques d’allocation, dans une interface claire.",
    "Explore on GitHub": "Explorer sur GitHub",
    "Interested in collaboration?": "Une collaboration vous intéresse ?",
    "I am open to research collaborations and applied data science projects internationally.": "Je suis ouvert aux collaborations de recherche et aux projets de science des données appliquée à l’international.",
    "Get in Touch": "Me contacter",
    "Built with": "Réalisé avec",
    "— customized by Géraud Ogounchi": "— personnalisé par Géraud Ogounchi",
    "Research Interests & Work": "Axes et travaux de recherche",
    "My work connects mathematical analysis, statistical learning and practical AI for real-world problems in Africa.": "Mes travaux relient l’analyse mathématique, l’apprentissage statistique et l’IA appliquée à des problèmes concrets en Afrique.",
    "Partial Differential Equations & Asymptotic Analysis": "Équations aux dérivées partielles et analyse asymptotique",
    "My IMSP Master's thesis,": "Mon mémoire de master à l’IMSP,",
    "studies convergence toward a Gaussian profile as time tends to infinity, together with convergence rates under finite moment conditions.": "étudie la convergence vers un profil gaussien lorsque le temps tend vers l’infini, ainsi que les taux de convergence sous des conditions de moments finis.",
    "Read Thesis": "Lire le mémoire",
    "Machine Learning & Statistical Modeling": "Apprentissage automatique et modélisation statistique",
    "At AIMS Senegal, I apply machine learning and statistical models to real-world problems. Current interests include": "À AIMS Sénégal, j’applique l’apprentissage automatique et les modèles statistiques à des problèmes réels. Mes intérêts actuels incluent le",
    "retrieval-augmented generation": "génération augmentée par récupération",
    "clinical AI": "IA clinique",
    "speech recognition": "reconnaissance vocale",
    ", and": " et",
    ", with an emphasis on robust evaluation and useful deployment.": ", avec un accent sur une évaluation rigoureuse et un déploiement utile.",
    "Clinical and Local-Language AI": "IA clinique et langues locales",
    "I explore language technologies that serve local contexts: medical transcription, OCR, named-entity extraction, multilingual translation, sign-language interfaces and grounded document search.": "J’explore des technologies linguistiques adaptées aux contextes locaux : transcription médicale, OCR, extraction d’entités, traduction multilingue, interfaces en langue des signes et recherche documentaire avec sources.",
    "Recognition and Distinction": "Distinction",
    "I was selected for the": "J’ai été sélectionné pour le",
    "for the project": "pour le projet",
    "at the University of Oxford. A Prompt Engineering / Generative AI certification is listed for 2026; the provider and link will be added when confirmed.": "à l’Université d’Oxford. Une certification en Prompt Engineering / IA générative est indiquée pour 2026 ; l’organisme et le lien seront ajoutés après confirmation.",
    "Applied AI Projects": "Projets d’IA appliquée",
    "Recent projects include a clinical intelligence system, French medical speech recognition, fake-news detection, RAG for scientific documents and iLearning SignAI. Project links will be published only when publicly available.": "Mes projets récents portent sur un système d’intelligence clinique, la reconnaissance vocale médicale en français, la détection de fausses informations, le RAG appliqué aux documents scientifiques et iLearning SignAI. Les liens seront publiés lorsqu’ils seront disponibles.",
    "Interested in collaborating on a research project?": "Vous souhaitez collaborer à un projet de recherche ?",
    "I am open to international research collaborations in mathematics, data science, and AI.": "Je suis ouvert aux collaborations internationales en mathématiques, science des données et IA.",
    "Contact Me": "Me contacter",
    "Designed with iPortfolio by": "Conçu avec iPortfolio par",
    "Mathematics Tutoring": "Cours particuliers de mathématiques",
    "Data Analysis & Mining": "Analyse et exploration de données",
    "Statistical Modeling": "Modélisation statistique",
    "Scientific Writing (LaTeX)": "Rédaction scientifique (LaTeX)",
    "Research Collaboration": "Collaboration de recherche",
    "Interested in any of these services? Feel free to reach out directly.": "L’un de ces services vous intéresse ? N’hésitez pas à me contacter.",
    "Since September 2022, I have taught and mentored mathematics in schools in Benin, offering structured support for secondary and early university learners.": "Depuis septembre 2022, j’enseigne les mathématiques dans des établissements au Bénin et accompagne des élèves du secondaire et du début de l’université.",
    "Mathematical analysis: limits, continuity, differentiation, integration": "Analyse mathématique : limites, continuité, dérivation, intégration",
    "Linear algebra: matrices, vector spaces, eigenvalues": "Algèbre linéaire : matrices, espaces vectoriels, valeurs propres",
    "Probability and statistics: distributions, hypothesis testing": "Probabilités et statistique : lois, tests d’hypothèses",
    "Preparation for baccalaureate, university entrance exams": "Préparation au baccalauréat et aux concours d’entrée à l’université",
    "Suitable for: Middle school, high school, and first-year university students.": "Public : collège, lycée et première année d’université.",
    "Leveraging Python, R, and SQL, I provide end-to-end data analysis services — from raw data collection to insightful visualizations and reports.": "Avec Python, R et SQL, je réalise des analyses de données de bout en bout, de la collecte à la visualisation et aux rapports.",
    "Exploratory data analysis (EDA) and data cleaning": "Analyse exploratoire (EDA) et nettoyage des données",
    "Data visualization with Matplotlib, Seaborn, ggplot2": "Visualisation avec Matplotlib, Seaborn et ggplot2",
    "Web scraping and automated data collection": "Extraction web et collecte automatisée de données",
    "High-dimensional data analysis and dimensionality reduction": "Analyse de données de grande dimension et réduction de dimension",
    "From classical ML to deep learning, NLP, speech recognition and clinical AI, I work on model design, evaluation and practical deployment.": "Du ML classique à l’apprentissage profond, au TAL, à la reconnaissance vocale et à l’IA clinique, je travaille sur la conception, l’évaluation et le déploiement de modèles.",
    "Classification, regression, and clustering models": "Modèles de classification, régression et regroupement",
    "Fraud detection and anomaly detection systems": "Détection de fraude et d’anomalies",
    "Deep learning (neural networks, CNNs) with TensorFlow/PyTorch": "Apprentissage profond (réseaux de neurones, CNN) avec TensorFlow / PyTorch",
    "Computer vision: image classification, object detection": "Vision par ordinateur : classification d’images et détection d’objets",
    "Grounded in rigorous mathematical training and current Data Science studies at AIMS Senegal, I work on statistical modeling and reproducible analysis.": "Forte d’une formation mathématique rigoureuse et d’études en science des données à AIMS Sénégal, je travaille sur la modélisation statistique et l’analyse reproductible.",
    "Regression analysis: linear, logistic, multivariate": "Analyse de régression : linéaire, logistique et multivariée",
    "Time series analysis and stochastic processes": "Analyse des séries temporelles et processus stochastiques",
    "PDE-based models and asymptotic analysis": "Modèles fondés sur les EDP et analyse asymptotique",
    "Climate dynamics and high-dimensional statistical models": "Dynamique du climat et modèles statistiques de grande dimension",
    "I use LaTeX for clear, reproducible academic documents, mathematical reports and presentations.": "J’utilise LaTeX pour produire des documents universitaires, rapports mathématiques et présentations clairs et reproductibles.",
    "Master's theses and PhD dissertations": "Mémoires de master et thèses de doctorat",
    "Research papers and journal articles": "Articles de recherche et publications scientifiques",
    "Mathematical reports with complex equations and figures": "Rapports mathématiques avec équations et figures",
    "Presentation slides with Beamer": "Présentations avec Beamer",
    "Open to collaborative research projects in applied mathematics, data science, and related fields. I bring both theoretical depth and practical computational skills.": "Ouvert aux projets de recherche collaborative en mathématiques appliquées, science des données et domaines connexes, j’apporte une expertise théorique et des compétences computationnelles.",
    "Mathematical analysis and PDE theory": "Analyse mathématique et théorie des EDP",
    "Data-driven approaches to scientific problems": "Approches fondées sur les données pour des problèmes scientifiques",
    "Climate dynamics and environmental modeling": "Dynamique du climat et modélisation environnementale",
    "AI for social impact projects": "IA au service de projets à impact social",
    "Let's Collaborate": "Collaborons",
    "Language": "Langue",
    "Set language to English": "Afficher en anglais",
    "Set language to French": "Afficher en français",
    "Your full name": "Votre nom complet",
    "e.g. Internship Opportunity  Data Science": "Ex. : offre de stage en science des données",
    "Your message...": "Votre message…",
    "Sending failed. Please try again.": "Échec de l’envoi. Veuillez réessayer.",
    "Network error. Please try again later.": "Erreur réseau. Veuillez réessayer plus tard."
  };

  const pageTitles = {
    "index.html": {
      en: "Géraud Ogounchi | Data Scientist & AI Researcher",
      fr: "Géraud Ogounchi | Data Scientist et chercheur en IA"
    },
    "portfolio-details.html": { en: "Projects – Géraud Ogounchi", fr: "Projets – Géraud Ogounchi" },
    "starter-page.html": { en: "Research – Géraud Ogounchi", fr: "Recherche – Géraud Ogounchi" },
    "service-details.html": { en: "Services – Géraud Ogounchi", fr: "Services – Géraud Ogounchi" }
  };
  const metaDescriptions = {
    en: "Portfolio of Géraud Badélé Ogounchi, Data Scientist and AI Researcher based in Lomé, Togo.",
    fr: "Portfolio de Géraud Badélé Ogounchi, data scientist et chercheur en IA basé à Lomé, au Togo."
  };
  const typedItems = {
    en: "Data Scientist,AI Researcher,ML Engineer,Mathematical Modeler",
    fr: "Data scientist,Chercheur en IA,Ingénieur en ML,Modélisateur mathématique"
  };
  const originalTextNodes = new WeakMap();

  function normalize(value) {
    return value.replace(/\s+/g, " ").trim();
  }

  function setLanguage(language) {
    const lang = language === "fr" ? "fr" : "en";
    document.documentElement.lang = lang;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || parent.closest("script, style, noscript")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let node;
    while ((node = walker.nextNode())) {
      if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
      const englishText = originalTextNodes.get(node);
      const english = normalize(englishText);
      if (lang === "fr" && translations[english]) {
        const original = englishText;
        const leading = original.match(/^\s*/)[0];
        const trailing = original.match(/\s*$/)[0];
        node.nodeValue = leading + translations[english] + trailing;
      } else {
        node.nodeValue = englishText;
      }
    }

    document.querySelectorAll("[placeholder]").forEach((element) => {
      if (!element.dataset.placeholderEnglish) element.dataset.placeholderEnglish = element.getAttribute("placeholder");
      const value = element.dataset.placeholderEnglish;
      element.setAttribute("placeholder", lang === "fr" ? (translations[value] || value) : value);
    });
    document.querySelectorAll("[title]").forEach((element) => {
      if (!element.dataset.titleEnglish) element.dataset.titleEnglish = element.getAttribute("title");
      const value = element.dataset.titleEnglish;
      element.setAttribute("title", lang === "fr" ? (translations[value] || value) : value);
    });
    document.querySelectorAll("[aria-label]").forEach((element) => {
      if (!element.dataset.ariaLabelEnglish) element.dataset.ariaLabelEnglish = element.getAttribute("aria-label");
      const value = element.dataset.ariaLabelEnglish;
      element.setAttribute("aria-label", lang === "fr" ? (translations[value] || value) : value);
    });

    const page = window.location.pathname.split("/").pop() || "index.html";
    if (pageTitles[page]) document.title = pageTitles[page][lang];
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", metaDescriptions[lang]);

    const typed = document.querySelector(".typed");
    if (typed) typed.setAttribute("data-typed-items", typedItems[lang]);
    document.querySelectorAll("[data-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === lang));
    });

    try {
      window.localStorage.setItem(storageKey, lang);
    } catch (error) {
      // The selected language still applies for this page when storage is unavailable.
    }
    document.dispatchEvent(new CustomEvent("portfolio:language-change", { detail: { language: lang } }));
  }

  let initialLanguage = "en";
  try {
    initialLanguage = window.localStorage.getItem(storageKey) === "fr" ? "fr" : "en";
  } catch (error) {
    initialLanguage = "en";
  }
  setLanguage(initialLanguage);

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
})();
