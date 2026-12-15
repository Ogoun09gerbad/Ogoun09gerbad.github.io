// Single source of content for portfolio.html, terminal.html, book.html and notebook.html.
// To add a project, paper, job or event: edit this file only.
const GH = 'https://github.com/Ogoun09gerbad/';
const DATA = {
  results: [
    ['6th', 'Google WAXAL speech recognition challenge', 'Zindi. Lingala and Shona, with an ensemble of w2v-BERT 2.0 models.'],
    ['14th of 214', 'Financial stress prediction', 'Zindi. Mobile-money data, with LightGBM, CatBoost and a GAM.'],
    ['900', 'training runs in one thesis', 'Reinforcement learning against classical option hedging, 50,000 test paths per market.'],
    ['−86%', 'sensor deployment cost', 'Submodular placement of air-quality sensors, compared with naive placement.']
  ],
  health: [
    { t: 'Operative reports, structured', d: 'Scanned surgical reports become structured clinical data: OCR with Qwen2.5-VL, entity extraction, then automatic anonymization. Each value keeps its confidence score and its position in the source text.', s: 'Qwen2.5-VL, Ollama, clinical NER, Streamlit' },
    { t: 'Medical dictation, offline', d: 'French dictations are transcribed on the local machine, so the audio never leaves it. Recordings are cut at natural pauses, missing passages are flagged, and a test bench measures word error rate and clinical-term errors.', s: 'LFM3-Audio-2B, PyTorch' },
    { t: 'Handwritten records, readable', d: 'TrOCR is being fine-tuned on a handwriting corpus with official splits. Real records are used only for the final test, once the model is frozen. The target exchange format is HL7 FHIR.', s: 'TrOCR, Transformers, HL7 FHIR' }
  ],
  papers: [
    { y: 'In progress', t: 'AIM²P: verified AI reasoning in mathematics and mathematical physics', w: 'Open research programme, founder', d: 'A language model reasons, SymPy computes and critiques, and Lean 4 certifies. The research proposal and AMP-Bench-mini, a 40-problem benchmark, are public.', l: [['Repository', 'https://github.com/AIM2P/research']] },
    { y: 'In preparation', t: 'Deep hedging and reinforcement learning: a variance gap', w: 'With Yaé Ulrich Gaba', d: 'Explains and quantifies the variance gap between deep hedging and model-free reinforcement learning hedgers under market frictions.', l: [] },
    { y: '2026', t: 'Holographic Krylov Complexity from Gravity', w: 'MIORPA research report, University of Oxford', d: 'A Routhian reduction makes the holographic momentum–complexity dictionary consistent for charged probes. Checked symbolically and numerically.', l: [['Zenodo', 'https://doi.org/10.5281/zenodo.22675312'], ['Code', GH + 'Holographic-Krylov-Complexity']] },
    { y: '2026', t: 'From Delta to Policy: Benchmarking Reinforcement Learning against Black–Scholes Delta Hedging under Market Frictions', w: 'MSc thesis, AIMS Senegal', d: 'Ten learned hedging methods against three classical hedges, with transaction costs and Heston stochastic volatility, and tests corrected for multiple comparisons.', l: [] },
    { y: '2025', t: 'Asymptotic Behaviour and Self-Similar Profiles of Solutions to the Heat Equation in ℝᴺ', w: 'Master’s thesis, IMSP Benin', d: 'Solutions converge to a Gaussian profile as t → ∞, an analogue of the central limit theorem, with explicit convergence rates.', l: [['PDF', 'Master_Thesis_Geraud.pdf']] },
    { y: '2024', t: 'Statistical Modelling for the Economic Development of SMEs', w: 'Internship report, CaSEG, Togo', d: 'Applied statistical models for the analysis of small and medium enterprises.', l: [['PDF', 'Projet_CaSEG.pdf']] },
    { y: '2022', t: 'Graph Theory and Scheduling', w: 'Research project, IMSP Benin', d: 'Scheduling and resource allocation with graph theory and combinatorial algorithms.', l: [['PDF', 'Graph_Theory.pdf']] }
  ],
  // k: language | learning | maths | data
  projects: [
    { k: 'learning', t: 'AI agents overrate their own work', d: 'An agent that keeps its best validation score is often keeping a lucky one. Over 40 searches on two datasets, I measured that gap at 2.4 to 2.7 accuracy points. Smoothing made the reported score more honest on both datasets, but improved the final choice on only one.', s: 'scikit-learn, agentic search, kernel smoothing', u: GH + 'agent-search-smoothing', i: 'site/agent-search.png', ia: 'Charts: the score the agent sees climbs to 82.3% while the true score stays near 79.9%' },
    { k: 'language', t: 'Wolof everyday chatbot', d: 'Qwen3-0.6B fine-tuned with LoRA, with retrieval and a safety filter, deployed as a Gradio Space. Team SunuTech, AIMS Senegal.', s: 'LoRA, Qwen3, Gradio', u: GH + 'sunutech-wolof-chatbot' },
    { k: 'language', t: 'RAG on scientific papers', d: 'Chunking strategies, embedding benchmark and cross-encoder reranking over 100 to 200 NLP papers. Team SunuTech.', s: 'RAG, embeddings, reranking', u: GH + 'Project-genAI' },
    { k: 'language', t: 'AI web research agent', d: 'Scrapes pages into a ChromaDB knowledge base, then answers with grounded retrieval and conversation memory.', s: 'FastAPI, LangChain, ChromaDB', u: GH + 'ai-web-research-agent' },
    { k: 'learning', t: 'Brain tumor MRI challenge', d: 'A full competition I designed at AIMS Senegal: 7,023 images, encrypted submissions, automatic grading and a baseline at about 92% accuracy.', s: 'PyTorch, EfficientNet-B0, GitHub Actions', u: GH + 'brain-tumor-mri-challenge' },
    { k: 'learning', t: 'Financial stress prediction', d: 'Feature engineering and model blending on mobile-money transactions. Ranked 14th of 214 on Zindi.', s: 'LightGBM, CatBoost, GAM', u: GH + 'Home_Challenge_Zindi' },
    { k: 'learning', t: 'Real-time traffic detection', d: 'Object detection and traffic monitoring on live video streams.', s: 'OpenCV, PyTorch', u: GH + 'Real-time-traffic-detection' },
    { k: 'learning', t: 'Object detection, two frameworks', d: 'Side-by-side detection experiments in PyTorch and TensorFlow, comparing several architectures.', s: 'PyTorch, TensorFlow', u: GH + 'object-detection-pytorch-tensorflow' },
    { k: 'maths', t: 'Air quality and sensor placement', d: 'Pollution forecasting, then submodular optimization of where to put sensors, on sensors.AFRICA data.', s: 'Forecasting, submodular optimization', u: GH + 'ENVIRONMENTAL-HEALTH-IN-A-SMART-CITIES-AIR-QUALITY-FORECASTING-AND-OPTIMAL-SENSOR-PLACEMENT-CITY' },
    { k: 'learning', t: 'Baltic Sea temperature', d: 'Rebuilds daily sea temperature from a coarse field and 120 simulated stations. A Gaussian process cuts the error by about 30%; neural fields come close but do not beat it.', s: 'PyTorch, Gaussian processes, neural fields', u: GH + 'baltic-neural-field', i: 'site/photos/baltic-maps.png', ia: 'Maps of Baltic Sea surface temperature from each method' },
    { k: 'maths', t: 'Portfolio optimization dashboard', d: 'Modern Portfolio Theory with Monte Carlo simulation and Sharpe ratio maximization on real market data.', s: 'Streamlit, yFinance', u: GH + 'portfolio-optimization' },
    { k: 'maths', t: 'Mathematical biology notebooks', d: 'Stochastic and deterministic epidemic models, with a two-strain model and waning immunity.', s: 'Gillespie SSA, ODEs', u: GH + 'mathematical-biology-workshop-2026' },
    { k: 'data', t: 'Dakar auto scraper', d: 'Collects, cleans and visualizes vehicle listings from a Senegalese marketplace.', s: 'Streamlit, web scraping', u: GH + 'App-Collection-Data', x: 'https://data-collection-real-time.streamlit.app/' },
    { k: 'data', t: 'Medical data visualizer', d: 'One of five freeCodeCamp data analysis projects, with charts built from medical examination data.', s: 'pandas, Matplotlib, Seaborn', u: GH + 'medical-data-visualizer' }
  ],
  jobs: [
    { y: '2026 to now', t: 'Data Scientist', w: 'Togo AI Lab, Agence Togo Digital', d: 'Privacy-first AI for health records and dictation. I also ran a field diagnostic in a public hospital and wrote the requirements for an information system interoperable with DHIS2.' },
    { y: '2026 to now', t: 'Founder, AIM²P', w: 'African AI for Mathematics & Mathematical Physics', d: 'Open research initiative on mathematical reasoning that a computer can verify, with language models, SymPy and Lean 4.' },
    { y: 'Oct 2026', t: 'AI Trainer', w: 'Advanced AI training for women researchers and PhD students, Lomé', d: 'Applied NLP, computer vision, model deployment and project mentoring.' },
    { y: 'Jul to Sep 2026', t: 'MIORPA Research Fellow', w: 'Mathematical Institute, University of Oxford (remote)', d: 'Eight weeks of one-to-one research on holographic Krylov complexity.' },
    { y: '2026', t: 'Challenge organizer', w: 'AIMS Senegal', d: 'Brain tumor MRI classification: data curation, grading, leaderboard and baseline.' },
    { y: '2024', t: 'Research and statistics intern', w: 'CaSEG, Togo', d: 'Statistical models for the economic development of small and medium enterprises.' },
    { y: '2022 to 2024', t: 'Mathematics teacher', w: 'Secondary schools, Benin', d: 'Algebra, analysis and probability, grades 6 to 11.' }
  ],
  studies: [
    { y: '2025 to 2026', t: 'MSc in Data Science, Big Data and AI', w: 'AIMS Senegal, AIMS Presidential Scholarship' },
    { y: '2023 to 2025', t: 'Master’s in Fundamental Mathematics and Applications', w: 'IMSP, Benin' },
    { y: '2021 to 2022', t: 'Bachelor’s in Mathematics and Computer Science', w: 'Faculty of Sciences and Technology, Natitingou, Benin' }
  ],
  interests: ['Reading', 'Music', 'Drawing', 'Travel'],
  // Events, newest first. i: photos as [file, description]
  moments: [
    { y: '10 December 2026', k: 'Public policy', t: 'Togo’s national AI strategy', w: 'Online working sessions', d: 'I ran the technical side of the online sessions, and was rapporteur and moderator for pillar 6. The screenshots show the session on pillar 2, about infrastructure.', i: [['site/photos/strategy-1.jpg', 'Participants waving during an online working session on the national AI strategy'], ['site/photos/strategy-2.jpg', 'Video call of the same session, with participants on screen']] },
    { y: 'October 2026', k: 'Training', t: 'Teaching AI to women researchers', w: 'Lomé, Togo', d: 'I was a trainer in an advanced AI programme for women researchers and PhD students: applied NLP, computer vision, model deployment and project mentoring.', i: [['site/photos/training.jpg', 'Géraud and another person holding a certificate of participation in front of a ProDigiT banner']] },
    { y: '19 to 23 October 2026', k: 'Workshop', t: 'Mathematical biology in Ghana', w: 'AIMS Ghana', d: 'A week led by Prof. Nick Monk on random and deterministic models of epidemics and immunity. My notes and notebooks are public.', u: GH + 'mathematical-biology-workshop-2026', i: [['site/photos/ghana-lab.jpg', 'Participants working together at computers during the AIMS Ghana workshop'], ['site/photos/ghana-group.jpg', 'Group photo of the workshop participants in front of UNESCO and DAAD banners']] },
    { y: '15 June 2026', k: 'Competition', t: 'Python Programming Challenge', w: 'AIMS Senegal', d: 'A full day of individual algorithmic problems in Python, without AI tools: an open round, then knockout rounds.', i: [['site/photos/python-challenge.jpg', 'Géraud holding a certificate of participation at the AIMS Senegal Python Programming Challenge'], ['site/photos/python-poster.png', 'Poster of the Python Programming Challenge, 2026 edition']] }
  ],
  skills: [
    ['Speech and document AI', 'ASR (w2v-BERT 2.0, Whisper), OCR (TrOCR, Qwen2.5-VL), clinical NER, de-identification, HL7 FHIR'],
    ['Language models', 'LoRA and QLoRA fine-tuning, RAG, reranking, LLM evaluation, Hugging Face, Unsloth, LangChain, Ollama'],
    ['Reinforcement learning and finance', 'PPO, SAC, TD3, QR-DQN, deep hedging, Stable-Baselines3, Black–Scholes, Heston'],
    ['Machine learning', 'PyTorch, TensorFlow, scikit-learn, LightGBM, CatBoost, XGBoost, OpenCV'],
    ['Mathematics', 'Probability, stochastic processes, PDEs, dynamical systems, convex, combinatorial and submodular optimization'],
    ['Engineering', 'Python, R, SQL, C/C++, JavaScript, Git, GitHub Actions, Docker, FastAPI, Streamlit, LaTeX']
  ]
};
