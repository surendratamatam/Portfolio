/**
 * SINGLE SOURCE OF TRUTH.
 * Edit this file to update the entire portfolio. No component changes needed.
 * Leave a link as "" and the UI shows it as "coming soon" instead of a broken link.
 */

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tech: string[];
  features: string[];
  implementation: string[];
  github: string; // "" until real URL is available
  demo: string; // "" until real URL is available
  image: string; // e.g. "/images/spam-detection.png" – "" shows a generated visual
};

export const portfolio = {
  site: {
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    title: "Tamatam Surendra Babu | AI/ML Engineer – Generative AI, LLM & RAG",
    description:
      "Portfolio of Tamatam Surendra Babu, an AI/ML Engineer in Bengaluru working with Python, Machine Learning, Generative AI, LLMs and Retrieval-Augmented Generation (RAG).",
    keywords: [
      "Surendra Babu AI/ML Engineer", "AI/ML Engineer Bengaluru", "Generative AI Developer", "Python Developer",
      "LLM Engineer", "RAG Developer", "Machine Learning Engineer", "LangChain", "FAISS", "ChromaDB",
    ],
    resumePath: "/resume/Surendra_Babu_Tamatam_Resume.pdf",
  },

  person: {
    name: "Tamatam Surendra Babu",
    initials: "SB",
    title: "AI/ML Engineer | Generative AI | LLM & RAG Developer",
    location: "Bengaluru, Karnataka, India",
    email: "surendratamatam02@gmail.com",
    phone: "+91 9121415987",
    linkedin: "https://www.linkedin.com/in/surendra-babu-tamatam-042180219/",
    github: "https://github.com/surendratamatam",
    photo: "", // e.g. "/images/profile.jpg" – leave empty until you add a real photo
  },

  hero: {
    heading: "Building Intelligent Solutions with AI & Machine Learning.",
    intro:
      "I'm Tamatam Surendra Babu, an AI/ML Engineer passionate about developing intelligent applications using Python, Machine Learning, Generative AI, Large Language Models and Retrieval-Augmented Generation.",
    typedRoles: ["Generative AI", "LLM applications", "RAG pipelines", "Machine Learning"],
  },

  about: {
    summary: [
      "AI/ML Engineer with professional experience at NVIDIA and hands-on exposure to Python, Machine Learning, Generative AI, Large Language Models (LLMs), and Retrieval-Augmented Generation (RAG).",
      "Skilled in building LLM application workflows, integrating model APIs, processing documents, generating embeddings, and implementing semantic retrieval with vector databases.",
      "Strong foundation in data preprocessing, feature engineering, model training, and evaluation using Scikit-learn, Pandas, NumPy, TensorFlow, and PyTorch.",
    ],
    familiarWith:
      "LangChain, OpenAI APIs, Hugging Face, FastAPI, Flask, AWS, Docker, NVIDIA NeMo, and NVIDIA NIM.",
    interests: ["Large language models", "Retrieval and semantic search", "LLM response evaluation", "Applied machine learning"],
    focus: "Building LLM application workflows: from document ingestion to retrieval, generation and evaluation.",
    background: "B.Tech in Computer Science and Engineering, followed by roles in AI/ML at NVIDIA and software development at Salesforce.",
    careerInterests: "Generative AI engineering, LLM and RAG application development, and machine learning roles.",
  },

  skills: [
    { category: "Programming", icon: "code", items: ["Python", "SQL", "OOP", "Data Structures and Algorithms"] },
    { category: "Machine Learning", icon: "chart", items: ["Supervised Learning", "Unsupervised Learning", "Data Preprocessing", "EDA", "Feature Engineering", "Model Training", "Model Evaluation", "Hyperparameter Tuning", "Scikit-learn", "XGBoost"] },
    { category: "Deep Learning", icon: "brain", items: ["Neural Networks", "CNN", "RNN", "Autoencoders", "TensorFlow", "PyTorch"] },
    { category: "Generative AI and LLM", icon: "sparkles", items: ["Generative AI", "LLMs", "GPT", "OpenAI API", "Hugging Face", "Prompt Engineering", "Tokenization", "Embeddings"] },
    { category: "RAG and Vector Search", icon: "database", items: ["RAG", "LangChain", "Document Loading", "Text Chunking", "FAISS", "ChromaDB", "Pinecone", "Semantic Search", "Similarity Search"] },
    { category: "Backend and Development", icon: "server", items: ["FastAPI", "Flask", "REST APIs", "JSON", "Streamlit", "Git", "GitHub", "Linux"] },
    { category: "Cloud and Deployment", icon: "cloud", items: ["AWS", "Docker"] },
    { category: "AI Evaluation", icon: "check", items: ["LLM Response Evaluation", "Prompt Testing", "Hallucination Identification", "Retrieval Relevance", "Model Performance Evaluation"] },
  ],

  experience: [
    {
      company: "NVIDIA Graphics Pvt. Ltd.",
      role: "Associate AI/ML Engineer",
      period: "October 2025 – August 2026",
      location: "Bengaluru, India",
      description:
        "Contributed to AI/ML and Generative AI workflows involving large language models and retrieval-augmented generation concepts.",
      points: [
        "Used Python and LangChain to develop and connect components of LLM application workflows.",
        "Worked with document ingestion and preparation steps, including text extraction, chunking, embedding generation, and retrieval for RAG workflows.",
        "Used FAISS and ChromaDB for vector storage, similarity search, and semantic retrieval.",
        "Integrated LLM capabilities through OpenAI APIs and explored Hugging Face models and libraries for NLP and transformer-based applications.",
        "Applied prompt design and response evaluation practices to assess contextual relevance, answer quality, and potential hallucinations.",
        "Worked with API development concepts using FastAPI/Flask and REST interfaces to connect application components.",
        "Gained exposure to NVIDIA AI, AWS, and Docker in the context of AI application workflows.",
      ],
      tech: ["Python", "LangChain", "FAISS", "ChromaDB", "OpenAI API", "Hugging Face", "FastAPI", "Flask", "AWS", "Docker"],
    },
    {
      company: "Salesforce",
      role: "Salesforce Developer Intern",
      period: "May 2025 – July 2025",
      location: "",
      description: "",
      points: [
        "Worked with Apex, Visualforce, Lightning Web Components (LWC), and SOQL.",
        "Developed and modified application components.",
        "Gained experience with REST API integrations and JSON-based data exchange.",
        "Practiced debugging and structured software development workflows.",
      ],
      tech: ["Apex", "Visualforce", "LWC", "SOQL", "REST API", "JSON"],
    },
  ],

  projects: [
    {
      slug: "spam-detection",
      title: "Optimized Spam Detection Using Bio-Inspired Optimization, Autoencoder and XGBoost",
      summary: "A machine learning workflow that classifies email messages as spam or legitimate.",
      description: "Built a machine learning workflow to classify email messages as spam or legitimate.",
      tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "TF-IDF", "Autoencoder", "XGBoost"],
      features: ["Text preprocessing", "TF-IDF feature extraction", "Autoencoder-based feature representation", "XGBoost classification", "Model performance evaluation"],
      implementation: [
        "Email text is cleaned and preprocessed, then converted to numeric features with TF-IDF.",
        "An autoencoder learns a compact feature representation of those TF-IDF features.",
        "An XGBoost classifier is trained on the learned representation to separate spam from legitimate mail.",
        "The model is evaluated using standard classification performance measures.",
      ],
      github: "",
      demo: "",
      image: "",
    },
    {
      slug: "face-mask-detection",
      title: "Face Mask Detection Using Deep Learning",
      summary: "An image-classification workflow that detects whether a person is wearing a face mask.",
      description: "Developed an image-classification workflow to detect whether a person was wearing a face mask.",
      tech: ["Python", "TensorFlow", "Keras", "OpenCV", "CNN"],
      features: ["Image preprocessing", "CNN model development", "TensorFlow/Keras implementation", "OpenCV image processing", "Prediction evaluation"],
      implementation: [
        "Images are preprocessed with OpenCV before being passed to the model.",
        "A convolutional neural network built with TensorFlow/Keras classifies each image as mask or no mask.",
        "Predictions are evaluated to measure how well the model performs.",
      ],
      github: "",
      demo: "",
      image: "",
    },
  ] satisfies Project[],

  genaiShowcase: {
    heading: "Exploring the Future of Generative AI",
    intro: "Generative AI projects I plan to build. Each one stays marked “Coming soon” until it is actually built and linked.",
    items: [
      { title: "RAG-based document question-answering system", status: "coming-soon", github: "", demo: "" },
      { title: "AI-powered PDF assistant", status: "coming-soon", github: "", demo: "" },
      { title: "LLM chatbot using LangChain", status: "coming-soon", github: "", demo: "" },
      { title: "Semantic search engine", status: "coming-soon", github: "", demo: "" },
      { title: "AI agent application", status: "coming-soon", github: "", demo: "" },
      { title: "LLM evaluation framework", status: "coming-soon", github: "", demo: "" },
    ] as { title: string; status: "coming-soon" | "completed"; github: string; demo: string }[],
  },

  education: [
    { degree: "B.Tech – Computer Science and Engineering", school: "Sree Vidyanikethan Engineering College, Tirupati", score: "CGPA: 8.3/10", period: "Graduated April 2025" },
    { degree: "Diploma – Electrical and Electronics Engineering", school: "Government Polytechnic College, Rayachoty", score: "CGPA: 80/100", period: "Graduated August 2022" },
    { degree: "SSC – 10th Standard", school: "AP Model School, Ramapuram", score: "CGPA: 8.3/10", period: "2019" },
  ],

  certifications: [
    { title: "Tata iQ – GenAI Powered Data Analytics Job Simulation", issuer: "Forage", date: "October 2026", url: "", credentialId: "" },
    { title: "Data Analytics", issuer: "Coursera", date: "", url: "", credentialId: "" },
    { title: "AP SSC Vocational – IT", issuer: "", date: "", url: "", credentialId: "" },
  ],

  contact: {
    heading: "Let's Build Something Intelligent Together.",
    text: "Open to AI/ML, Generative AI and LLM engineering roles. Send a message and I'll reply by email.",
  },
};

export type Portfolio = typeof portfolio;
