// ===================== Contact Form Gmail + Google Sheet Config =====================
// Paste your deployed Google Apps Script Web App URL (from google-apps-script.gs)
// to save submissions to a Google Sheet database AND email surendratamatam02@gmail.com.
// Leave empty to use FormSubmit direct Gmail delivery automatically.
const GOOGLE_SCRIPT_URL = "";
const CONTACT_EMAIL = "surendratamatam02@gmail.com";

// ===================== AI Term Glossary (for Hover Tooltip & Voice) =====================
const AI_TERMS = {
  rag: {
    title: "RAG Pipelines",
    text: "Retrieval-Augmented Generation connects large language models directly to verified knowledge bases so answers stay accurate, grounded, and free from hallucinations."
  },
  llm: {
    title: "LLM Applications",
    text: "Large Language Models engineered with thoughtful prompts, context retrieval, and careful evaluation guardrails to deliver dependable answers."
  },
  genai: {
    title: "Generative AI",
    text: "AI systems that learn rich patterns from large datasets to create helpful text, summaries, code, and structured insights."
  },
  langchain: {
    title: "LLM Orchestration",
    text: "Using LangChain to smoothly connect document loaders, text chunking, embeddings, retrievers, prompts, and language model APIs."
  },
  python: {
    title: "Python",
    text: "Surendra's core programming language for data preprocessing, machine learning training, FastAPI backends, and generative AI workflows."
  },
  vectordb: {
    title: "Vector Search",
    text: "Storing text embeddings inside FAISS, ChromaDB, or Pinecone to retrieve the most relevant information through semantic similarity search."
  },
  fastapi: {
    title: "FastAPI",
    text: "A fast, modern Python framework for exposing machine learning models and LLM workflows as clean REST APIs."
  },
  cloud: {
    title: "AWS & Cloud",
    text: "Deploying and scaling AI and machine learning applications reliably on AWS with reproducible cloud workflows."
  },
  docker: {
    title: "Docker",
    text: "Packaging Python code, model dependencies, and API services into portable containers so they run consistently everywhere."
  },
  autoencoder: {
    title: "Autoencoders",
    text: "Neural networks trained to compress and reconstruct data, great for compact feature representation and anomaly detection."
  },
  xgboost: {
    title: "XGBoost",
    text: "A fast, accurate gradient-boosted decision tree algorithm well suited for structured classification tasks."
  },
  cnn: {
    title: "CNN",
    text: "Convolutional Neural Networks designed to detect visual patterns like edges, shapes, and objects in images."
  },
  opencv: {
    title: "OpenCV",
    text: "A widely used computer vision library for preparing, transforming, and analyzing images and video frames."
  },
  tensorflow: {
    title: "TensorFlow",
    text: "An end-to-end deep learning framework used alongside Keras to design, train, and evaluate neural networks."
  },
  pytorch: {
    title: "PyTorch",
    text: "A flexible deep learning library popular for transformers, research, and custom neural network training."
  },
  huggingface: {
    title: "Hugging Face",
    text: "An open ecosystem of pretrained transformer models, tokenizers, embeddings, and natural language processing tools."
  },
  embeddings: {
    title: "Embeddings",
    text: "Dense numeric vectors that capture the meaning of text so semantically similar ideas sit close together."
  },
  nemo: {
    title: "NVIDIA NeMo & NIM",
    text: "NVIDIA platforms for building, customizing, and deploying optimized generative AI and large language model microservices."
  },
  eval: {
    title: "LLM Evaluation",
    text: "Structured testing of contextual relevance, answer quality, retrieval accuracy, and potential hallucinations."
  },
  apex: {
    title: "Apex",
    text: "Salesforce's strongly typed, Java-like server-side language used for custom business logic, triggers, and API integrations."
  },
  lwc: {
    title: "Lightning Web Components",
    text: "Modern web-standards component framework for building fast, responsive, reusable Salesforce CRM interfaces."
  },
  soql: {
    title: "SOQL & SOSL",
    text: "Salesforce query and search languages used to retrieve leads, contacts, and sales reporting records efficiently."
  },
  scso: {
    title: "SCSO Optimization",
    text: "Sand Cat Swarm Optimization — a bio-inspired algorithm used to tune hyperparameters like learning rate and tree depth."
  },
  react: {
    title: "React.js",
    text: "Component-based JavaScript library for building responsive, stateful single-page web interfaces with React Hooks."
  },
  nodejs: {
    title: "Node.js",
    text: "Server-side JavaScript runtime paired with Express.js to build fast REST APIs, authentication, and backend workflows."
  },
  jwt: {
    title: "JWT / OAuth",
    text: "Industry-standard token authentication and authorization methods securing user login sessions and API access."
  }
};

// ===================== First-Person Confident Male Narrations (I have developed / worked with...) =====================
const ITEM_NARRATIONS = {
  "about-summary": {
    label: "About Me",
    speech:
      "Hi! I'm Tamatam Surendra Babu, an AI and ML engineer with hands-on experience at NVIDIA. I specialize in Python, machine learning, generative AI, large language models, and retrieval-augmented generation. I build real-world LLM workflows, integrate model APIs, process documents into embeddings, and implement semantic search with vector databases. I also bring strong experience in data preprocessing, model training, and evaluation using Scikit-learn, Pandas, NumPy, TensorFlow, and PyTorch, along with LangChain, FastAPI, Flask, AWS, Docker, NVIDIA NeMo, and NVIDIA NIM."
  },
  "exp-nvidia": {
    label: "NVIDIA Experience",
    speech:
      "At NVIDIA Graphics Private Limited, I worked as an Associate AI and ML Engineer from October 2025 to August 2026 in Bengaluru, India. I contributed to generative AI workflows involving large language models and retrieval-augmented generation. Using Python and LangChain, I connected LLM application components and handled document ingestion, including text extraction, chunking, embedding generation, and semantic retrieval. I worked with FAISS and ChromaDB, integrated OpenAI APIs and Hugging Face models, evaluated prompts for answer quality and hallucinations, and worked with FastAPI, Flask, AWS, and Docker."
  },
  "exp-salesforce": {
    label: "Salesforce Internship",
    speech:
      "During my Salesforce Developer internship from May 2024 to June 2024, I customized and enhanced Salesforce CRM applications using Apex, Visualforce, and Lightning Web Components. I built dynamic UI components, wrote efficient SOQL and SOSL queries for leads, contacts, and reporting, integrated external services via REST and SOAP APIs using Salesforce CLI, automated workflows with Process Builder and Apex Triggers, and wrote test classes to optimize performance and maintain deployment readiness."
  },
  "proj-spam": {
    label: "Spam Detection Project",
    speech:
      "In my Optimized Spam Detection project from 2024 to 2025, I built an NLP machine learning system to classify emails and messages as spam or ham while minimizing false positives. I cleaned text with stemming, lemmatization, and SMOTE balancing, extracted TF-IDF features, compared Logistic Regression, Naive Bayes, Random Forest, and XGBoost, and used Autoencoder with Sand Cat Swarm Optimization to tune hyperparameters. It achieved 98 to 99 percent test accuracy with a simple Flask demo. Technologies used include Python, NLTK, Scikit-learn, Pandas, NumPy, TF-IDF, SMOTE, Autoencoder, SCSO, and XGBoost."
  },
  "proj-mask": {
    label: "Face Mask Detection Project",
    speech:
      "In my Face Mask Detection project from 2024, I built a real-time computer vision system to detect whether a person is wearing a mask for public safety monitoring. I preprocessed and augmented images, trained a Convolutional Neural Network with TensorFlow and Keras using ReLU, MaxPooling, and Dropout on an 80-20 split, and integrated OpenCV Haar Cascade and DNN detection on a live webcam feed with green and red bounding boxes. It achieved around 97 percent accuracy running at 20 to 30 frames per second. Technologies used include Python, TensorFlow, Keras, OpenCV, NumPy, and CNNs."
  },
  "proj-spotify": {
    label: "Spotify Clone Project",
    speech:
      "In my Spotify Clone full-stack web project from 2023, I replicated core music streaming features including login, browsing songs via the Spotify Web API, playlist management, and real-time audio playback. I built a responsive frontend with React.js, HTML, CSS, and JavaScript, a RESTful backend with Node.js and Express.js, JWT and OAuth authentication, MongoDB or Firebase storage, and HTML5 Audio controls. This project strengthened my full-stack API, security, and responsive design skills."
  },
  "skill-prog": {
    label: "Programming Skills",
    speech:
      "In Programming, I work confidently with Python, SQL, object-oriented programming, and data structures and algorithms."
  },
  "skill-ml": {
    label: "Machine Learning Skills",
    speech:
      "In Machine Learning, I've worked with supervised and unsupervised learning, data preprocessing, exploratory data analysis, feature engineering, model evaluation, Scikit-learn, and XGBoost."
  },
  "skill-dl": {
    label: "Deep Learning Skills",
    speech:
      "In Deep Learning, I've built with neural networks, Convolutional Neural Networks, Recurrent Neural Networks, Autoencoders, TensorFlow, and PyTorch."
  },
  "skill-genai": {
    label: "Generative AI & LLMs",
    speech:
      "In Generative AI and LLMs, I work with GPT, the OpenAI API, Hugging Face, prompt engineering, tokenization, and embeddings."
  },
  "skill-rag": {
    label: "RAG & Vector Search",
    speech:
      "In RAG and Vector Search, I use LangChain, document loading, text chunking, FAISS, ChromaDB, Pinecone, and semantic similarity search."
  },
  "skill-backend": {
    label: "Backend & Tools",
    speech:
      "In Backend and Tools, I've worked with FastAPI, Flask, REST APIs, JSON, Streamlit, Git, GitHub, and Linux."
  },
  "skill-cloud": {
    label: "Cloud & MLOps",
    speech:
      "In Cloud and MLOps, I have exposure to AWS, Docker, NVIDIA NeMo, and NVIDIA NIM."
  },
  "skill-eval": {
    label: "AI Evaluation Skills",
    speech:
      "In AI Evaluation, I focus on LLM response evaluation, prompt testing, hallucination detection, and retrieval relevance."
  },
  "edu-btech": {
    label: "B.Tech Education",
    speech:
      "For my education, I completed my Bachelor of Technology in Computer Science and Engineering from Sree Vidyanikethan Engineering College. I graduated in April 2025 with a CGPA of 8.3 out of 10."
  },
  "edu-diploma": {
    label: "Diploma Education",
    speech:
      "I completed my Diploma in Electrical and Electronics Engineering from Government Polytechnic College in April 2022, graduating with a CGPA of 8.0 out of 10."
  },
  "edu-ssc": {
    label: "High School (SSC)",
    speech:
      "I completed my High School SSC at A P Model School in April 2019 with a CGPA of 8.3 out of 10."
  },
  "volunteer-exp": {
    label: "Volunteer Experience",
    speech:
      "In volunteer leadership, I organized events for TAIT and Mohana Mantra at Sree Vidyanikethan Engineering College. I also served as an NSS Volunteer, building teamwork and leadership skills, and was appointed as Assistant School Pupil Leader in 9th grade and School Pupil Leader in 10th grade, organizing school events and programs."
  },
  "cert-tata": {
    label: "Tata iQ Certification",
    speech:
      "I completed the Tata iQ Generative AI Powered Data Analytics Job Simulation on Forage in October 2026. It included practical exercises in exploratory data analysis, data preprocessing, risk profiling, ethical AI, and agentic AI strategy."
  },
  "cert-google": {
    label: "Google Data Analytics",
    speech:
      "I hold the Google Data Analytics Certificate, covering data cleaning, SQL, analysis, visualization, and data-driven decision making."
  },
  "cert-ssc-it": {
    label: "SSC Vocational (IT)",
    speech:
      "I also completed the SSC Vocational Information Technology Certificate, building my early foundation in computing and IT."
  },
  "hobbies-interests": {
    label: "Hobbies & Interests",
    speech:
      "Outside of work, I enjoy cycling, swimming, content creation, and video editing. I'm always excited about learning new technologies relevant to AI and software engineering."
  },
  "contact-email": {
    label: "Email Contact",
    speech:
      "You can reach me by email at surendra tamatam, 0, 2, at gmail dot com. Feel free to click the copy icon to copy it right away."
  },
  "contact-phone": {
    label: "Phone Contact",
    speech:
      "My mobile number is plus 9, 1, pause, 9, 1, 2, 1, 4, pause, 1, 5, 9, 8, 7. Looking forward to hearing from you!"
  },
  "contact-location": {
    label: "Location",
    speech:
      "I'm currently based in Bengaluru, Karnataka, postal code 5, 6, 0, 0, 3, 7, India."
  }
};

// ===================== Project Data (for Detailed Modal) =====================
const projectDetails = {
  "spam-detection": {
    category: "ML & NLP",
    timeline: "2024 – 2025",
    metric: "98–99% Test Accuracy",
    title: "Optimized Spam Detection Using Bio-Inspired Optimization, Autoencoder & XGBoost",
    summary:
      "Built an optimized NLP machine learning model to accurately classify messages and emails as spam or ham (not spam), focusing on high precision and minimizing false positives through advanced preprocessing and hyperparameter optimization.",
    highlights: [
      "<strong>Text Preprocessing:</strong> Removed stopwords, punctuation, and special characters; applied lowercase normalization, stemming/lemmatization, and class balancing using SMOTE.",
      "<strong>Feature Extraction:</strong> Converted text into weighted numerical vectors via TF-IDF to highlight words distinguishing spam from legitimate messages.",
      "<strong>Model Building &amp; Tuning:</strong> Benchmarked Logistic Regression, Naive Bayes, Random Forest, and XGBoost; selected XGBoost and integrated Autoencoder + SCSO (Sand Cat Swarm Optimization) to optimize learning rate and tree depth.",
      "<strong>Evaluation &amp; Demo:</strong> Assessed using Accuracy, Precision, Recall, F1-score, and Confusion Matrix; wrapped into a lightweight Flask demo interface."
    ],
    results: [
      "Achieved 98–99% accuracy on test data with significantly fewer false positives than baseline models.",
      "Demonstrated how optimized NLP pipelines strengthen email filtering and cybersecurity."
    ],
    extensions: [
      "Deploy as a Gmail / Outlook browser plugin for live spam filtering.",
      "Experiment with BERT / Transformer models for deeper semantic understanding."
    ],
    tech: ["Python", "NLTK", "Pandas", "NumPy", "Scikit-learn", "TF-IDF", "SMOTE", "Autoencoder", "SCSO", "XGBoost", "Flask"]
  },
  "mask-detection": {
    category: "Deep Learning & Computer Vision",
    timeline: "2024",
    metric: "~97% Accuracy • 20–30 FPS",
    title: "Face Mask Detection System (Real-Time AI)",
    summary:
      "Real-time computer vision and deep learning system designed to detect whether people are wearing face masks for public safety monitoring in offices, airports, and malls.",
    highlights: [
      "<strong>Data Collection &amp; Augmentation:</strong> Prepared masked/unmasked face images (LFW/custom dataset), resized and normalized inputs, and applied rotation, flipping, and zoom augmentation.",
      "<strong>CNN Architecture:</strong> Built a Convolutional Neural Network in TensorFlow/Keras using ReLU activations, MaxPooling, and Dropout to prevent overfitting.",
      "<strong>Training &amp; Validation:</strong> Split ~80% training / 20% validation, reaching 95–98% validation accuracy.",
      "<strong>Real-Time OpenCV Integration:</strong> Connected Haar Cascade / DNN face detection to a live webcam feed with green (Mask) and red (No Mask) bounding boxes."
    ],
    results: [
      "Real-time laptop webcam detection at ~20–30 FPS.",
      "~97% test image accuracy deployed as a Python desktop application."
    ],
    extensions: [
      "Deploy on Raspberry Pi with MobileNetV2 for faster edge IoT surveillance.",
      "Integrate thermal sensors for automated screening workflows."
    ],
    tech: ["Python", "TensorFlow", "Keras", "OpenCV", "CNN", "NumPy", "Jupyter / PyCharm"]
  },
  "spotify-clone": {
    category: "Full-Stack Web Development",
    timeline: "2023",
    metric: "Full-Stack • JWT / OAuth",
    title: "Spotify Clone — Web Music Streaming Platform",
    summary:
      "Full-stack web application replicating core Spotify features—user login, song browsing, playlist management, and real-time audio playback—demonstrating end-to-end frontend, backend, database, and API integration.",
    highlights: [
      "<strong>Frontend (React.js):</strong> Built reusable responsive UI components, dynamic routing, React Hooks state management, search bar, song lists, and audio controls.",
      "<strong>Backend (Node.js + Express):</strong> Created RESTful APIs for authentication, playlists, and music data; integrated Spotify Web API for real titles, artists, and album covers.",
      "<strong>Database &amp; Security:</strong> Stored user profiles, playlists, and liked songs in MongoDB/Firebase with secure JWT/OAuth login sessions.",
      "<strong>Audio &amp; Responsive Design:</strong> Powered playback sequencing via HTML5 Audio API with CSS Flexbox/Grid layouts for desktop and mobile."
    ],
    results: [
      "Fully functional prototype with secure login, playlist CRUD, and real-time playback.",
      "Smooth responsive UX and clean REST API authentication flow."
    ],
    extensions: [
      "Add real-time synced lyrics via external lyrics APIs.",
      "Build AI-based song recommendations and PWA offline playback support."
    ],
    tech: ["React.js", "HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB / Firebase", "Spotify Web API", "JWT / OAuth", "Postman"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const htmlEl = document.documentElement;
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;

  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Theme Toggle (Defaults to Dark)
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  const applyTheme = (theme) => {
    htmlEl.setAttribute("data-bs-theme", theme);
    if (themeIcon) themeIcon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
  };

  applyTheme(localStorage.getItem("portfolio-theme") || "dark");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = htmlEl.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  // 3. Scroll Progress, Navbar Shadow & Back-to-Top
  const navbar = document.getElementById("mainNavbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTopBtn = document.getElementById("backToTopBtn");

  const onScroll = () => {
    const scrollY = window.scrollY;
    navbar?.classList.toggle("scrolled", scrollY > 12);
    if (scrollProgress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.style.width = `${maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0}%`;
    }
    backToTopBtn?.classList.toggle("show", scrollY > 360);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  backToTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // 4. Auto-close mobile navbar + Animated Sliding Active Pill Indicator
  const navbarNav = document.getElementById("navbarNav");
  const navLinksList = document.getElementById("navLinksList");
  const navSlider = document.getElementById("navSlider");
  const navLinks = navLinksList ? navLinksList.querySelectorAll(".nav-link") : [];

  const moveNavSlider = (targetLink) => {
    if (!navSlider || !navLinksList || !targetLink) return;
    if (window.innerWidth < 992) {
      navSlider.classList.remove("is-ready");
      return;
    }
    const listRect = navLinksList.getBoundingClientRect();
    const linkRect = targetLink.getBoundingClientRect();
    navSlider.style.width = `${linkRect.width}px`;
    navSlider.style.transform = `translateX(${linkRect.left - listRect.left}px)`;
    navSlider.classList.add("is-ready");
  };

  const syncSliderToActive = () => {
    const active = navLinksList?.querySelector(".nav-link.active") || navLinks[0];
    if (active) moveNavSlider(active);
  };

  navLinks.forEach((link) => {
    link.addEventListener("pointerenter", () => moveNavSlider(link));
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      moveNavSlider(link);
    });
  });

  navLinksList?.addEventListener("pointerleave", syncSliderToActive);
  window.addEventListener("resize", syncSliderToActive, { passive: true });
  document.body.addEventListener("activate.bs.scrollspy", syncSliderToActive);
  setTimeout(syncSliderToActive, 120);

  if (navbarNav) {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarNav, { toggle: false });
    navbarNav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.getComputedStyle(navbarNav).display !== "none" && navbarNav.classList.contains("show")) {
          bsCollapse.hide();
        }
      });
    });
  }

  // 5. Realistic Natural Voice Selection Engine
  const voiceSelect = document.getElementById("voiceSelect");
  let availableVoices = [];
  let selectedVoiceURI = localStorage.getItem("portfolio-voice-uri") || "";

  // Higher score = more natural, confident MALE neural voice
  const scoreVoice = (v) => {
    const name = v.name.toLowerCase();
    const lang = (v.lang || "").toLowerCase();
    if (!lang.startsWith("en")) return -100;

    let score = 0;
    // Microsoft Edge / Windows Online Neural voices (most realistic free voices)
    if (name.includes("natural")) score += 60;
    if (name.includes("online")) score += 30;
    // Strong priority for natural MALE voices matching a 25-year-old male engineer
    if (name.includes("prabhat")) score += 65; // Natural Indian English Male (ideal match!)
    if (name.includes("guy") || name.includes("andrew") || name.includes("brian") || name.includes("ryan") || name.includes("christopher") || name.includes("eric") || name.includes("davis") || name.includes("thomas") || name.includes("liam") || name.includes("connor") || name.includes("william")) score += 48;
    if (name.includes("google uk english male") || name.includes("google us english male")) score += 52;
    if (name.includes("rishi")) score += 46; // Apple Indian English Male
    if (name.includes("daniel") || name.includes("oliver") || name.includes("aaron") || name.includes("arthur") || name.includes("alex")) score += 38;
    if (name.includes("male")) score += 26;
    // Enhanced/Premium macOS/iOS quality bonus
    if (name.includes("premium") || name.includes("enhanced")) score += 36;
    // De-prioritize female voices only in Auto ranking (user can still pick manually)
    if (name.includes("neerja") || name.includes("aria") || name.includes("jenny") || name.includes("ava") || name.includes("sonia") || name.includes("libby") || name.includes("samantha") || name.includes("karen") || name.includes("moira") || name.includes("tessa") || name.includes("female") || name.includes("zira") || name.includes("hazel") || name.includes("susan") || name.includes("heera") || name.includes("natasha")) score -= 45;
    // Prefer Indian / US / UK English accents
    if (lang === "en-in") score += 16;
    else if (lang === "en-us" || lang === "en-gb") score += 10;
    // De-prioritize older robotic SAPI desktop voices
    if (name.includes("david") || name.includes("mark") || name.includes("george")) score -= 22;
    return score;
  };

  const getBestVoice = () => {
    if (!availableVoices.length) return null;
    if (selectedVoiceURI) {
      const manual = availableVoices.find((v) => v.voiceURI === selectedVoiceURI);
      if (manual) return manual;
    }
    const ranked = [...availableVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a));
    return ranked[0] && scoreVoice(ranked[0]) > -50 ? ranked[0] : availableVoices[0];
  };

  const populateVoices = () => {
    if (!synth) return;
    availableVoices = synth.getVoices() || [];
    if (!voiceSelect || !availableVoices.length) return;

    const englishVoices = availableVoices
      .filter((v) => (v.lang || "").toLowerCase().startsWith("en"))
      .sort((a, b) => scoreVoice(b) - scoreVoice(a));

    const best = getBestVoice();
    voiceSelect.innerHTML = `<option value="">Auto (${best ? best.name.replace(/Microsoft |Google |Online \(Natural\) /g, "").trim() : "Natural Voice"})</option>`;
    englishVoices.forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v.voiceURI;
      const badge = scoreVoice(v) >= 40 ? " ★" : "";
      opt.textContent = `${v.name} (${v.lang})${badge}`;
      if (v.voiceURI === selectedVoiceURI) opt.selected = true;
      voiceSelect.appendChild(opt);
    });
  };

  if (synth) {
    populateVoices();
    if (typeof synth.onvoiceschanged !== "undefined") {
      synth.onvoiceschanged = populateVoices;
    }
  }

  voiceSelect?.addEventListener("change", () => {
    selectedVoiceURI = voiceSelect.value;
    localStorage.setItem("portfolio-voice-uri", selectedVoiceURI);
    const chosen = getBestVoice();
    speakText(
      chosen
        ? `Hello! I am now using the ${chosen.name.replace(/Online \(Natural\)/g, "natural")} voice. Feel free to hover over any project, experience, or certification card.`
        : "Voice updated. Hover over any card to hear a polite explanation.",
      "Voice Preview",
      null,
      true
    );
  });

  // Format abbreviations & phone numbers digit-by-digit so voices NEVER read "91,214" as ninety-one thousand
  const formatForNaturalSpeech = (raw) =>
    (raw || "")
      .replace(/,?\s*pause,\s*/gi, ". ")
      .replace(/\+91[\s-]*(\d{5})[\s-]*(\d{5})/g, (_, a, b) =>
        `plus 9 1. ${a.split("").join(", ")}. ${b.split("").join(", ")}`
      )
      .replace(/\b560037\b/g, "5, 6, 0, 0, 3, 7")
      .replace(/\s+/g, " ")
      .replace(/AI\/ML/gi, "AI and ML")
      .replace(/B\.Tech/gi, "Bachelor of Technology")
      .replace(/REST APIs?/gi, (m) => (m.endsWith("s") ? "rest APIs" : "rest API"))
      .replace(/CGPA:\s*8\.3\s*\/\s*10/gi, "CGPA of 8.3 out of 10")
      .replace(/&/g, " and ")
      .replace(/[•|]/g, ", ")
      .replace(/\s+–\s+|\s+-\s+/g, " to ")
      .trim();

  // 6. Animated Voice Waveform Visualizer (Inside On-Demand Drawer)
  const waveCanvas = document.getElementById("waveformCanvas");
  let waveMode = "idle"; // "idle" | "listening" | "speaking"

  if (waveCanvas) {
    const wCtx = waveCanvas.getContext("2d");
    const bars = 34;
    let phase = 0;

    const renderWave = () => {
      const w = waveCanvas.width;
      const h = waveCanvas.height;
      wCtx.clearRect(0, 0, w, h);

      const grad = wCtx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "#22d3ee");
      grad.addColorStop(0.55, "#60a5fa");
      grad.addColorStop(1, "#c084fc");
      wCtx.fillStyle = grad;

      const step = w / bars;
      const speed = waveMode === "listening" ? 0.16 : waveMode === "speaking" ? 0.18 : 0.05;
      phase += prefersReducedMotion ? 0 : speed;

      for (let i = 0; i < bars; i += 1) {
        const norm = Math.abs((i - (bars - 1) / 2) / ((bars - 1) / 2));
        const envelope = Math.pow(1 - norm, 0.85);
        const ampBase = waveMode === "idle" ? 0.42 : waveMode === "listening" ? 0.92 : 0.78;
        const osc =
          0.35 +
          0.65 * Math.abs(Math.sin(phase + i * 0.48) * Math.cos(phase * 0.65 - i * 0.22));
        const barH = Math.max(4, h * envelope * ampBase * osc);
        const x = i * step + step * 0.28;
        const y = (h - barH) / 2;
        const bw = Math.max(2.4, step * 0.42);
        wCtx.beginPath();
        wCtx.roundRect(x, y, bw, barH, bw / 2);
        wCtx.fill();
      }
      requestAnimationFrame(renderWave);
    };
    requestAnimationFrame(renderWave);
  }

  // 7. Polite Natural Speech Playback + Now-Explaining Bar
  const speechToggle = document.getElementById("speechToggle");
  const speechIcon = document.getElementById("speechIcon");
  const nowExplainingBar = document.getElementById("nowExplainingBar");
  const nowExplainingText = document.getElementById("nowExplainingText");
  const stopSpeechBtn = document.getElementById("stopSpeechBtn");

  let speechEnabled = localStorage.getItem("portfolio-speech") !== "off";
  let hoverSpeakTimer = null;
  let leaveGraceTimer = null;
  let activeCardEl = null;
  let activeNarrateKey = null;
  let speechSource = "manual"; // "hover" | "manual"
  let speechQueueToken = 0;

  const clearNarrationUI = () => {
    if (activeCardEl) {
      activeCardEl.classList.remove("narrating-card", "speaking-highlight");
      activeCardEl = null;
    }
    activeNarrateKey = null;
    nowExplainingBar?.classList.add("d-none");
  };

  const stopSpeech = () => {
    speechQueueToken += 1; // Immediately cancel any queued sentence timers
    if (hoverSpeakTimer) {
      clearTimeout(hoverSpeakTimer);
      hoverSpeakTimer = null;
    }
    if (leaveGraceTimer) {
      clearTimeout(leaveGraceTimer);
      leaveGraceTimer = null;
    }
    if (synth) synth.cancel();
    clearNarrationUI();
    window.portfolioAvatar3D?.setSpeaking(false);
    if (waveMode === "speaking") waveMode = "idle";
  };

  // Pick a natural human gesture matching the topic being explained
  const pickGestureForLabel = (label = "") => {
    const l = label.toLowerCase();
    if (l.includes("contact") || l.includes("email") || l.includes("phone") || l.includes("location") || l.includes("welcome") || l.includes("enabled")) return "wave";
    if (l.includes("skill") || l.includes("programming") || l.includes("learning") || l.includes("gen") || l.includes("rag") || l.includes("backend") || l.includes("cloud")) return "enumerate";
    if (l.includes("evaluation") || l.includes("think")) return "think";
    if (l.includes("education") || l.includes("certification")) return "present";
    if (l.includes("project") || l.includes("spam") || l.includes("mask")) return "pointLeft";
    return "explain";
  };

  // Speaks naturally sentence-by-sentence for human pacing without clipping long narrations
  const speakText = (rawText, label = "Explaining", highlightEl = null, force = false, source = "manual") => {
    if (!synth || (!speechEnabled && !force)) return;
    const clean = formatForNaturalSpeech(rawText);
    if (!clean || clean.length < 2) return;

    stopSpeech();
    speechSource = source;
    const token = speechQueueToken;

    if (highlightEl) {
      activeCardEl = highlightEl;
      highlightEl.classList.add(highlightEl.classList.contains("card") ? "narrating-card" : "speaking-highlight");
    }

    if (nowExplainingBar && nowExplainingText) {
      nowExplainingText.textContent = label;
      nowExplainingBar.classList.remove("d-none");
    }

    // Split sentences without regex lookbehind (safe on older iOS Safari < 16.4 as well)
    const sentences = (clean.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g) || [clean])
      .map((s) => s.trim())
      .filter(Boolean);
    const voice = getBestVoice();
    let idx = 0;

    const speakNext = () => {
      if (token !== speechQueueToken) return;
      if (idx >= sentences.length) {
        clearNarrationUI();
        if (waveMode === "speaking") waveMode = "idle";
        return;
      }

      const chunk = sentences[idx].trim();
      idx += 1;
      if (!chunk) {
        speakNext();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunk);
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || "en-IN";
      utterance.rate = 0.99;  // Confident, energetic modern male cadence
      utterance.pitch = 0.97; // Slightly grounded, warm confident male tone
      utterance.volume = 1.0;

      utterance.onstart = () => {
        if (token === speechQueueToken) {
          if (waveMode !== "listening") waveMode = "speaking";
          window.portfolioAvatar3D?.setSpeaking(true, label, pickGestureForLabel(label));
        }
      };
      utterance.onend = () => {
        if (token !== speechQueueToken) return;
        setTimeout(speakNext, 160);
      };
      utterance.onerror = () => {
        if (token === speechQueueToken) {
          clearNarrationUI();
          window.portfolioAvatar3D?.setSpeaking(false);
          if (waveMode === "speaking") waveMode = "idle";
        }
      };

      if (synth.paused) synth.resume();
      synth.speak(utterance);
    };

    speakNext();
  };

  const syncSpeechUI = () => {
    if (speechToggle && speechIcon) {
      speechToggle.classList.toggle("speech-active", speechEnabled);
      speechToggle.setAttribute("aria-pressed", String(speechEnabled));
      speechToggle.title = speechEnabled
        ? "Voice explanations ON (hover any card to listen)"
        : "Voice explanations OFF (click to turn on)";
      speechIcon.className = speechEnabled ? "bi bi-volume-up" : "bi bi-volume-mute";
    }
  };
  syncSpeechUI();

  speechToggle?.addEventListener("click", () => {
    speechEnabled = !speechEnabled;
    localStorage.setItem("portfolio-speech", speechEnabled ? "on" : "off");
    syncSpeechUI();
    if (!speechEnabled) {
      stopSpeech();
    } else {
      speakText(
        "Voice explanations are now turned on. Simply move your cursor over any project, experience, skill, education, or certification card, and I will gladly explain it.",
        "Voice Enabled",
        null,
        true
      );
    }
  });

  stopSpeechBtn?.addEventListener("click", stopSpeech);

  // 8. Whole-Item Narration — Desktop hover (mouse) + Mobile/Tablet tap (synchronous user gesture)
  const scheduleHoverStop = () => {
    if (leaveGraceTimer) clearTimeout(leaveGraceTimer);
    leaveGraceTimer = setTimeout(() => {
      if (speechSource === "hover") {
        stopSpeech();
      }
    }, 120);
  };

  const narrateCards = document.querySelectorAll("[data-narrate]");
  narrateCards.forEach((card) => {
    const key = card.dataset.narrate;
    const item = ITEM_NARRATIONS[key];
    if (!item) return;

    // Desktop mouse hover (ignores touch/pen so hybrid laptops & phones never ghost-fire)
    card.addEventListener("pointerenter", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      if (!speechEnabled) return;
      if (leaveGraceTimer) {
        clearTimeout(leaveGraceTimer);
        leaveGraceTimer = null;
      }
      if (activeNarrateKey === key) return;

      if (hoverSpeakTimer) clearTimeout(hoverSpeakTimer);
      hoverSpeakTimer = setTimeout(() => {
        activeNarrateKey = key;
        speakText(item.speech, item.label, card, false, "hover");
      }, 360);
    });

    card.addEventListener("pointerleave", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      if (card.contains(e.relatedTarget)) return;
      if (hoverSpeakTimer) {
        clearTimeout(hoverSpeakTimer);
        hoverSpeakTimer = null;
      }
      // Turn voiceover off immediately when moving cursor off this card
      if (activeCardEl === card || activeNarrateKey === key) {
        scheduleHoverStop();
      }
    });

    // Mobile & touch tap-to-speak (runs synchronously inside click gesture for iOS Safari & Chrome Android)
    card.addEventListener("click", (e) => {
      if (e.target.closest("a, button, input, textarea, select, [data-term]")) return;
      if (!speechEnabled) return;
      // Only handle touch/coarse-pointer devices here; desktop uses mouse hover cleanly
      const isTouchPointer = isTouchDevice || e.pointerType === "touch" || e.pointerType === "pen";
      if (!isTouchPointer) return;

      if (hoverSpeakTimer) {
        clearTimeout(hoverSpeakTimer);
        hoverSpeakTimer = null;
      }
      if (leaveGraceTimer) {
        clearTimeout(leaveGraceTimer);
        leaveGraceTimer = null;
      }

      // If tapping the currently speaking card again, stop cleanly
      if (speechSource === "touch" && activeNarrateKey === key) {
        stopSpeech();
        return;
      }

      // Because this listener runs before the expandable toggle, is-expanded means this tap is collapsing it
      if (card.classList.contains("expandable-card") && card.classList.contains("is-expanded")) {
        stopSpeech();
        return;
      }

      activeNarrateKey = key;
      speakText(item.speech, item.label, card, false, "touch");
    });
  });

  // Stop touch-triggered narration when tapping outside any narrated card, term, or control
  document.addEventListener("click", (e) => {
    if (speechSource !== "touch") return;
    if (e.target.closest("[data-narrate], [data-term], button, a, input, textarea, select, .voice-drawer, #avatarCornerDock")) {
      return;
    }
    stopSpeech();
  });

  // Also stop hover-triggered voiceover if the cursor leaves the browser window
  document.addEventListener("pointerleave", () => {
    if (speechSource === "hover") stopSpeech();
  });

  // 9. Individual AI Term Explainer Tooltip (Explicit [data-term] click or hero hover)
  const floatingExplainer = document.getElementById("floatingExplainer");
  const floatingExplainerBadge = document.getElementById("floatingExplainerBadge");
  const floatingExplainerText = document.getElementById("floatingExplainerText");

  const positionFloatingExplainer = (el) => {
    if (!floatingExplainer) return;
    const rect = el.getBoundingClientRect();
    const cardW = 290;
    let left = rect.left;
    let top = rect.bottom + 10;
    if (left + cardW > window.innerWidth - 16) left = Math.max(16, window.innerWidth - cardW - 16);
    if (top + 145 > window.innerHeight - 16) top = Math.max(16, rect.top - 140);
    floatingExplainer.style.left = `${left}px`;
    floatingExplainer.style.top = `${top}px`;
  };

  document.querySelectorAll("[data-term]").forEach((termEl) => {
    const key = termEl.dataset.term;
    const info = AI_TERMS[key];
    if (!info) return;

    termEl.addEventListener("pointerenter", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      if (floatingExplainer && floatingExplainerBadge && floatingExplainerText) {
        floatingExplainerBadge.textContent = info.title;
        floatingExplainerText.textContent = info.text;
        positionFloatingExplainer(termEl);
        floatingExplainer.classList.remove("d-none");
      }

      if (termEl.closest("#home") && speechEnabled) {
        if (leaveGraceTimer) {
          clearTimeout(leaveGraceTimer);
          leaveGraceTimer = null;
        }
        if (hoverSpeakTimer) clearTimeout(hoverSpeakTimer);
        hoverSpeakTimer = setTimeout(() => {
          speakText(`${info.title}. ${info.text}`, info.title, termEl, false, "hover");
        }, 280);
      }
    });

    termEl.addEventListener("pointerleave", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      floatingExplainer?.classList.add("d-none");
      if (termEl.closest("#home")) {
        if (hoverSpeakTimer) {
          clearTimeout(hoverSpeakTimer);
          hoverSpeakTimer = null;
        }
        if (activeCardEl === termEl) {
          scheduleHoverStop();
        }
      }
    });

    termEl.addEventListener("click", (e) => {
      e.stopPropagation();
      if (floatingExplainer && floatingExplainerBadge && floatingExplainerText) {
        floatingExplainerBadge.textContent = info.title;
        floatingExplainerText.textContent = info.text;
        positionFloatingExplainer(termEl);
        floatingExplainer.classList.remove("d-none");
      }
      speakText(`${info.title}. ${info.text}`, info.title, termEl, true, "manual");
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopSpeech();
  });

  // 10. On-Demand Voice Command Drawer (Bottom-Right — Portrait Stays Clean!)
  const voiceWidget = document.getElementById("voiceWidget");
  const closeVoiceWidget = document.getElementById("closeVoiceWidget");
  const tryVoiceBtn = document.getElementById("tryVoiceBtn");
  const navMicBtn = document.getElementById("navMicBtn");
  const guideStartVoiceBtn = document.getElementById("guideStartVoiceBtn");
  const voiceListenArea = document.getElementById("voiceListenArea");
  const voiceWidgetTitle = document.getElementById("voiceWidgetTitle");
  const voiceStatusText = document.getElementById("voiceStatusText");
  const voiceSubText = document.getElementById("voiceSubText");

  const openVoiceWidget = () => voiceWidget?.classList.remove("d-none");
  closeVoiceWidget?.addEventListener("click", () => {
    voiceWidget?.classList.add("d-none");
    if (isListening && recognition) recognition.stop();
  });

  const runVoiceCommand = (rawCommand) => {
    const cmd = (rawCommand || "").toLowerCase().trim();
    openVoiceWidget();
    if (voiceStatusText) voiceStatusText.textContent = `“${rawCommand}”`;

    if (cmd.includes("rag")) {
      if (voiceSubText) voiceSubText.textContent = "Explaining RAG Pipelines...";
      speakText(`Sure! ${AI_TERMS.rag.title}. ${AI_TERMS.rag.text}`, "RAG Pipelines", null, true);
    } else if (cmd.includes("llm")) {
      if (voiceSubText) voiceSubText.textContent = "Explaining LLM Applications...";
      speakText(`Certainly. ${AI_TERMS.llm.title}. ${AI_TERMS.llm.text}`, "LLM Applications", null, true);
    } else if (cmd.includes("spam")) {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      if (voiceSubText) voiceSubText.textContent = "Explaining Spam Detection project";
      speakText(ITEM_NARRATIONS["proj-spam"].speech, "Spam Detection Project", document.querySelector('[data-narrate="proj-spam"]'), true);
    } else if (cmd.includes("mask") || cmd.includes("face")) {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      if (voiceSubText) voiceSubText.textContent = "Explaining Face Mask Detection project";
      speakText(ITEM_NARRATIONS["proj-mask"].speech, "Face Mask Detection", document.querySelector('[data-narrate="proj-mask"]'), true);
    } else if (cmd.includes("project")) {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      if (voiceSubText) voiceSubText.textContent = "Opened Projects section";
      speakText(
        "Here are Surendra's technical projects: Optimized Spam Detection using Autoencoder and XGBoost, and Face Mask Detection using deep learning. Hover over either project card to hear the full walkthrough from start to end.",
        "Projects",
        null,
        true
      );
    } else if (cmd.includes("nvidia") || cmd.includes("experience") || cmd.includes("work")) {
      document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
      if (voiceSubText) voiceSubText.textContent = "Explaining NVIDIA experience";
      speakText(ITEM_NARRATIONS["exp-nvidia"].speech, "NVIDIA Experience", document.querySelector('[data-narrate="exp-nvidia"]'), true);
    } else if (cmd.includes("cert")) {
      document.getElementById("education")?.scrollIntoView({ behavior: "smooth" });
      if (voiceSubText) voiceSubText.textContent = "Explaining Certification";
      speakText(ITEM_NARRATIONS["cert-tata"].speech, "Certification", document.querySelector('[data-narrate="cert-tata"]'), true);
    } else if (cmd.includes("education") || cmd.includes("degree") || cmd.includes("college")) {
      document.getElementById("education")?.scrollIntoView({ behavior: "smooth" });
      if (voiceSubText) voiceSubText.textContent = "Explaining Education";
      speakText(ITEM_NARRATIONS["edu-btech"].speech, "Education", document.querySelector('[data-narrate="edu-btech"]'), true);
    } else if (cmd.includes("skill") || cmd.includes("tech")) {
      document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
      if (voiceSubText) voiceSubText.textContent = "Opened Skills section";
      speakText(
        "Here are Surendra's technical skills spanning Python, machine learning, deep learning, generative AI, RAG and vector search, backend APIs, cloud deployment, and evaluation. Hover over any category card to hear all the skills inside it.",
        "Technical Skills",
        null,
        true
      );
    } else if (cmd.includes("contact") || cmd.includes("email") || cmd.includes("hire")) {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      if (voiceSubText) voiceSubText.textContent = "Opened Contact section";
      speakText(
        "Here is the contact section. You can copy Surendra's email, call him, or prepare a quick message using the form. He would be glad to connect.",
        "Contact",
        null,
        true
      );
    } else {
      if (voiceSubText) voiceSubText.textContent = 'Try: "Explain RAG", "Projects", "Education", or "Certification"';
      speakText(
        "I am happy to help! You can ask me to explain RAG, LLMs, projects, NVIDIA experience, skills, education, certifications, or how to contact Surendra.",
        "Voice Guide",
        null,
        true
      );
    }
  };

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let isListening = false;

  const startVoiceListening = () => {
    openVoiceWidget();

    if (!SpeechRecognition) {
      if (voiceStatusText) voiceStatusText.textContent = "Mic unavailable in this browser";
      if (voiceSubText) voiceSubText.textContent = "Try any quick command chip below!";
      return;
    }

    if (isListening && recognition) {
      recognition.stop();
      return;
    }

    stopSpeech();
    recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isListening = true;
      waveMode = "listening";
      voiceWidget?.classList.add("is-listening");
      if (voiceWidgetTitle) voiceWidgetTitle.textContent = "Listening...";
      if (voiceStatusText) voiceStatusText.textContent = "I'm listening...";
      if (voiceSubText) voiceSubText.textContent = 'Try: "Explain RAG", "Certification", or "Projects"';
    };

    recognition.onresult = (event) => {
      runVoiceCommand(event.results[0][0].transcript);
    };

    recognition.onerror = () => {
      if (voiceStatusText) voiceStatusText.textContent = "Sorry, I didn't catch that";
      if (voiceSubText) voiceSubText.textContent = "Click to try again or tap a command chip";
    };

    recognition.onend = () => {
      isListening = false;
      waveMode = "idle";
      voiceWidget?.classList.remove("is-listening");
      if (voiceWidgetTitle) voiceWidgetTitle.textContent = "Voice Assistant";
    };

    recognition.start();
  };

  [voiceListenArea, tryVoiceBtn, navMicBtn, guideStartVoiceBtn].forEach((btn) => {
    btn?.addEventListener("click", startVoiceListening);
  });

  window.openPortfolioVoiceDrawer = startVoiceListening;

  document.querySelectorAll("[data-command]").forEach((chip) => {
    chip.addEventListener("click", () => runVoiceCommand(chip.dataset.command));
  });

  // 11. Project Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  // 10b. Hover Auto-Expand (no click required) + Click to Pin/Unpin (only one open per section)
  const expandableCards = document.querySelectorAll(".expandable-card");
  const openTimers = new WeakMap();
  const closeTimers = new WeakMap();

  const collapseOtherCardsInSection = (card) => {
    const scope = card.closest("[data-expand-scope], section");
    if (!scope) return;
    scope.querySelectorAll(".expandable-card.is-expanded").forEach((other) => {
      if (other !== card && other.dataset.pinned !== "true") {
        other.classList.remove("is-expanded");
        other.setAttribute("aria-expanded", "false");
      }
    });
  };

  const setExpanded = (card, expanded) => {
    if (expanded) collapseOtherCardsInSection(card);
    card.classList.toggle("is-expanded", expanded);
    card.setAttribute("aria-expanded", String(expanded));
  };

  const clearCardTimers = (card) => {
    const ot = openTimers.get(card);
    if (ot) {
      clearTimeout(ot);
      openTimers.delete(card);
    }
    const ct = closeTimers.get(card);
    if (ct) {
      clearTimeout(ct);
      closeTimers.delete(card);
    }
  };

  expandableCards.forEach((card) => {
    // Desktop: automatically expand smoothly on mouse hover without clicking
    card.addEventListener("pointerenter", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      clearCardTimers(card);
      if (card.classList.contains("is-expanded")) return;
      const t = setTimeout(() => setExpanded(card, true), 140);
      openTimers.set(card, t);
    });

    card.addEventListener("pointerleave", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      if (card.contains(e.relatedTarget)) return;
      clearCardTimers(card);
      if (card.dataset.pinned === "true") return;
      const t = setTimeout(() => setExpanded(card, false), 240);
      closeTimers.set(card, t);
    });

    // Click pins/unpins on desktop and toggles cleanly on touch devices
    card.addEventListener("click", (e) => {
      if (e.target.closest("a, button, input, textarea, select, [data-term]")) return;
      clearCardTimers(card);
      const isPinned = card.dataset.pinned === "true";
      if (isTouchDevice) {
        setExpanded(card, !card.classList.contains("is-expanded"));
      } else if (isPinned) {
        card.dataset.pinned = "false";
        setExpanded(card, false);
      } else {
        card.dataset.pinned = "true";
        setExpanded(card, true);
      }
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        clearCardTimers(card);
        const willOpen = !card.classList.contains("is-expanded");
        card.dataset.pinned = willOpen ? "true" : "false";
        setExpanded(card, willOpen);
      }
    });
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        b.classList.remove("active", "btn-cyan");
        b.classList.add("btn-outline-info");
      });
      btn.classList.add("active", "btn-cyan");
      btn.classList.remove("btn-outline-info");

      projectItems.forEach((item) => {
        item.classList.toggle("d-none", filter !== "all" && item.dataset.category !== filter);
      });
    });
  });

  // 12. Project Modal (also politely explains when opened!)
  const modalEl = document.getElementById("projectModal");
  const projectModal = modalEl ? new bootstrap.Modal(modalEl) : null;

  document.querySelectorAll(".view-project-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const pid = btn.dataset.projectId;
      const data = projectDetails[pid];
      if (!data || !projectModal) return;
      document.getElementById("projectModalCategory").textContent = data.category;
      document.getElementById("projectModalTitle").textContent = data.title;
      document.getElementById("projectModalSummary").textContent = data.summary;
      const metaEl = document.getElementById("projectModalMeta");
      if (metaEl) {
        metaEl.innerHTML = [
          data.timeline ? `<span class="badge bg-body-secondary text-body border"><i class="bi bi-calendar3 me-1"></i>${data.timeline}</span>` : "",
          data.metric ? `<span class="badge cyan-subtle-badge"><i class="bi bi-stars me-1"></i>${data.metric}</span>` : ""
        ].join("");
      }
      document.getElementById("projectModalHighlights").innerHTML = data.highlights
        .map((item) => `<li>${item}</li>`)
        .join("");
      const resultsEl = document.getElementById("projectModalResults");
      if (resultsEl) {
        resultsEl.innerHTML = (data.results || []).map((item) => `<li>${item}</li>`).join("");
      }
      const extEl = document.getElementById("projectModalExtensions");
      if (extEl) {
        extEl.innerHTML = (data.extensions || []).map((item) => `<li>${item}</li>`).join("");
      }
      document.getElementById("projectModalTech").innerHTML = data.tech
        .map((t) => `<span class="skill-badge">${t}</span>`)
        .join("");
      projectModal.show();

      const keyMap = {
        "spam-detection": "proj-spam",
        "mask-detection": "proj-mask",
        "spotify-clone": "proj-spotify"
      };
      const key = keyMap[pid];
      if (speechEnabled && key && ITEM_NARRATIONS[key]) {
        speakText(ITEM_NARRATIONS[key].speech, ITEM_NARRATIONS[key].label, null, false);
      }
    });
  });

  // 13. Copy Email
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  copyEmailBtn?.addEventListener("click", async (e) => {
    e.stopPropagation();
    const email = "surendratamatam02@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.innerHTML = '<i class="bi bi-check2 text-cyan"></i>';
      speakText("Surendra's email address has been copied to your clipboard. Thank you!", "Email Copied", null, false);
      setTimeout(() => (copyEmailBtn.innerHTML = '<i class="bi bi-clipboard"></i>'), 1800);
    } catch {
      prompt("Copy email address:", email);
    }
  });

  // 14. Contact Form Validation + Direct Gmail Delivery (FormSubmit AJAX) with mailto fallback
  const contactForm = document.getElementById("contactForm");
  const contactSubmitBtn = document.getElementById("contactSubmitBtn");
  const formAlert = document.getElementById("formAlert");

  const showFormAlert = (type, html) => {
    if (!formAlert) return;
    formAlert.className = `alert alert-${type} mt-3 mb-0`;
    formAlert.innerHTML = html;
  };

  contactForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      return;
    }

    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const subject = document.getElementById("messageSubject").value.trim();
    const message = document.getElementById("messageBody").value.trim();
    const honey = contactForm.querySelector('input[name="_honey"]')?.value || "";
    if (honey) return; // Honeypot spam trap

    // Save a lightweight client-side history log
    try {
      const log = JSON.parse(localStorage.getItem("portfolio-contact-log") || "[]");
      log.push({ name, email, subject, message, submittedAt: new Date().toISOString() });
      localStorage.setItem("portfolio-contact-log", JSON.stringify(log));
    } catch {
      // Ignore storage quota issues
    }

    const openMailtoFallback = () => {
      const body = `Hi Surendra,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
      window.location.href = `mailto:surendratamatam02@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    };

    // FormSubmit requires http:// or https:// (Live Server / deployed host);
    // Google Apps Script works on http://, https://, and even many local setups.
    if (!GOOGLE_SCRIPT_URL && window.location.protocol === "file:") {
      openMailtoFallback();
      showFormAlert(
        "warning",
        '<i class="bi bi-info-circle me-2"></i>Direct Gmail delivery requires running this site via Live Server or a live URL (e.g., GitHub Pages / Netlify / Vercel). I opened your email app with the message pre-filled instead!'
      );
      speakText("Your email draft is ready! Host the site or use Live Server for direct Gmail delivery.", "Draft Ready", null, false);
      contactForm.reset();
      contactForm.classList.remove("was-validated");
      return;
    }

    const originalBtnHtml = contactSubmitBtn ? contactSubmitBtn.innerHTML : "";
    if (contactSubmitBtn) {
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Sending...';
    }

    try {
      if (GOOGLE_SCRIPT_URL) {
        // Text/plain avoids CORS preflight issues with Google Apps Script Web Apps
        const response = await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ name, email, subject, message })
        });
        const result = await response.json().catch(() => ({ ok: response.ok }));
        if (response.ok && result.ok !== false) {
          showFormAlert(
            "success",
            `<i class="bi bi-check-circle me-2"></i>Thank you! Your message has been saved and sent directly to <strong>${CONTACT_EMAIL}</strong>.`
          );
          speakText("Thank you! Your message has been sent directly to my Gmail.", "Message Sent", null, false);
          contactForm.reset();
          contactForm.classList.remove("was-validated");
        } else {
          throw new Error(result.error || "Apps Script submission failed");
        }
      } else {
        const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            _subject: `Portfolio Message: ${subject}`,
            _template: "table",
            _captcha: "false"
          })
        });

        const result = await response.json().catch(() => ({}));
        if (response.ok && result.success !== "false") {
          showFormAlert(
            "success",
            `<i class="bi bi-check-circle me-2"></i>Thank you! Your message has been sent directly to <strong>${CONTACT_EMAIL}</strong>. <em>(First time only: check Gmail and click FormSubmit&rsquo;s activation link.)</em>`
          );
          speakText("Thank you! Your message has been sent directly to my Gmail.", "Message Sent", null, false);
          contactForm.reset();
          contactForm.classList.remove("was-validated");
        } else {
          throw new Error(result.message || "Submission failed");
        }
      }
    } catch {
      openMailtoFallback();
      showFormAlert(
        "warning",
        `<i class="bi bi-exclamation-triangle me-2"></i>Could not reach the Gmail service right now, so I opened your default email app with the message ready to send to <strong>${CONTACT_EMAIL}</strong>.`
      );
    } finally {
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.innerHTML = originalBtnHtml;
      }
    }
  });

  // 15. Cursor-Reactive Spotlight Borders & Subtle Tilt on Cards
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (isTouchDevice) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
      if (!prefersReducedMotion && card.classList.contains("tilt-card")) {
        const rotateY = (x / rect.width - 0.5) * 4.5;
        const rotateX = (0.5 - y / rect.height) * 4.5;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      }
    });
    card.addEventListener("pointerleave", () => {
      if (card.classList.contains("tilt-card")) card.style.transform = "";
    });
  });

  // 16. Trailing Cursor Glow & Ring
  const cursorGlow = document.getElementById("cursorGlow");
  const cursorRing = document.getElementById("cursorRing");
  const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };

  if (!isTouchDevice && !prefersReducedMotion && cursorGlow && cursorRing) {
    let gx = mouse.x, gy = mouse.y, rx = mouse.x, ry = mouse.y;
    document.addEventListener(
      "pointermove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        if (!mouse.active) {
          mouse.active = true;
          cursorGlow.style.opacity = "1";
          cursorRing.style.opacity = "1";
        }
      },
      { passive: true }
    );
    document.addEventListener("pointerleave", () => {
      mouse.active = false;
      cursorGlow.style.opacity = "0";
      cursorRing.style.opacity = "0";
    });
    document.addEventListener("pointerover", (e) => {
      if (e.target.closest("a, button, .btn, .ai-term, .skill-badge, .card")) {
        cursorRing.classList.add("is-hovering");
      }
    });
    document.addEventListener("pointerout", (e) => {
      if (e.target.closest("a, button, .btn, .ai-term, .skill-badge, .card")) {
        cursorRing.classList.remove("is-hovering");
      }
    });
    document.addEventListener("pointerdown", () => cursorRing.classList.add("is-clicking"));
    document.addEventListener("pointerup", () => cursorRing.classList.remove("is-clicking"));

    const animateCursor = () => {
      gx += (mouse.x - gx) * 0.1;
      gy += (mouse.y - gy) * 0.1;
      rx += (mouse.x - rx) * 0.25;
      ry += (mouse.y - ry) * 0.25;
      cursorGlow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%, -50%)`;
      cursorRing.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);
  }

  // 17. Click Burst & Button Ripple
  if (!prefersReducedMotion) {
    document.addEventListener("pointerdown", (e) => {
      const burst = document.createElement("span");
      burst.className = "click-burst";
      burst.style.left = `${e.clientX}px`;
      burst.style.top = `${e.clientY}px`;
      document.body.appendChild(burst);
      burst.addEventListener("animationend", () => burst.remove());

      for (let i = 0; i < 6; i += 1) {
        const spark = document.createElement("span");
        spark.className = "click-spark";
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.3;
        const dist = 22 + Math.random() * 16;
        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;
        spark.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
        spark.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
        document.body.appendChild(spark);
        spark.addEventListener("animationend", () => spark.remove());
      }

      const btn = e.target.closest(".btn");
      if (btn) {
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement("span");
        ripple.className = "ripple-wave";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        btn.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove());
      }
    });
  }

  // 18. Scroll Reveal
  const revealTargets = document.querySelectorAll("section .card, .timeline-item");
  revealTargets.forEach((el, idx) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(idx % 3) * 60}ms`;
  });
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.remove("reveal"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target;
            target.classList.add("is-visible");
            const delayMs = parseFloat(target.style.transitionDelay) || 0;
            setTimeout(() => {
              target.classList.remove("reveal", "is-visible");
              target.style.transitionDelay = "";
            }, 680 + delayMs);
            obs.unobserve(target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // 19. Subtle Neural-Network Canvas Background
  const canvas = document.getElementById("bgCanvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0, height = 0, particles = [];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(48, Math.max(20, Math.floor((width * height) / 30000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.4 + Math.random() * 1.4
      }));
    };

    // Track scroll motion so ambient layers pause cleanly during active transitions and stay smooth when settled
    let isScrolling = false;
    let scrollIdleTimer = null;
    window.addEventListener(
      "scroll",
      () => {
        isScrolling = true;
        document.body.classList.add("is-scrolling");
        if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
        scrollIdleTimer = setTimeout(() => {
          isScrolling = false;
          document.body.classList.remove("is-scrolling");
        }, 160);
      },
      { passive: true }
    );

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = htmlEl.getAttribute("data-bs-theme") === "dark";
      const nodeColor = isDark ? "rgba(34, 211, 238, 0.78)" : "rgba(2, 132, 199, 0.54)";
      const lineRGB = isDark ? "34, 211, 238" : "2, 132, 199";

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        // Hold particle drift steady while scrolling between sections, then resume smoothly
        if (!isScrolling) {
          p.x = (p.x + p.vx + width) % width;
          p.y = (p.y + p.vy + height) % height;
        }

        if (mouse.active && !isTouchDevice) {
          const d = Math.hypot(mouse.x - p.x, mouse.y - p.y);
          if (d < 175) {
            ctx.strokeStyle = isDark
              ? `rgba(168, 85, 247, ${((1 - d / 175) * 0.58).toFixed(3)})`
              : `rgba(109, 40, 217, ${((1 - d / 175) * 0.42).toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = nodeColor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 145) {
            ctx.strokeStyle = `rgba(${lineRGB}, ${((1 - d / 145) * 0.36).toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawParticles);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    requestAnimationFrame(drawParticles);
  }

  // 20. Subtle Cursor-Reactive Parallax on Full-Screen Hero & Section Banners + Scroll Cue Fade
  const heroBgImg = document.querySelector(".hero-bg-img");
  const heroScrollCue = document.getElementById("heroScrollCue");
  const sectionBanners = document.querySelectorAll(".section-banner");

  if (heroScrollCue) {
    const syncScrollCue = () => heroScrollCue.classList.toggle("is-hidden", window.scrollY > 80);
    syncScrollCue();
    window.addEventListener("scroll", syncScrollCue, { passive: true });
  }

  if (!isTouchDevice && !prefersReducedMotion) {
    let targetNX = 0;
    let targetNY = 0;
    let smoothNX = 0;
    let smoothNY = 0;

    window.addEventListener(
      "pointermove",
      (e) => {
        targetNX = (e.clientX / window.innerWidth) * 2 - 1;
        targetNY = (e.clientY / window.innerHeight) * 2 - 1;
      },
      { passive: true }
    );

    const animateParallax = () => {
      smoothNX += (targetNX - smoothNX) * 0.08;
      smoothNY += (targetNY - smoothNY) * 0.08;

      if (heroBgImg) {
        heroBgImg.style.setProperty("--hero-px", `${(-smoothNX * 11).toFixed(2)}px`);
        heroBgImg.style.setProperty("--hero-py", `${(-smoothNY * 8).toFixed(2)}px`);
      }

      sectionBanners.forEach((banner) => {
        banner.style.setProperty("--banner-px", `${(smoothNX * 4.5).toFixed(2)}px`);
        banner.style.setProperty("--banner-py", `${(smoothNY * 3.5).toFixed(2)}px`);
      });

      requestAnimationFrame(animateParallax);
    };
    requestAnimationFrame(animateParallax);
  }
});
