/*
  EDIT YOUR PORTFOLIO HERE.
  Update the text, skills, experience, projects, education and links below.
  Save the file and refresh index.html. No framework or build process required.
*/
window.PORTFOLIO_DATA = {
  profile: {
    name: "Tamatam Surendra Babu",
    shortName: "Surendra Babu",
    role: "AI/ML Engineer",
    email: "surendratamatam02@gmail.com",
    phone: "+91 9121415987",
    location: "Bengaluru, Karnataka, India",
    linkedin: "https://www.linkedin.com/in/surendra-babu-tamatam-042180219/",
    github: "https://github.com/surendratamatam",
    // Add your resume PDF in this folder and set the path, e.g. "assets/Surendra_Babu_Resume.pdf"
    resume: "",
    tagline: "I work across Python, machine learning and Generative AI, with hands-on exposure to LLM application workflows, document processing, embeddings and semantic retrieval.",
    summary: "AI/ML Engineer with professional experience at NVIDIA and hands-on exposure to Python, Machine Learning, Generative AI, Large Language Models (LLMs), and Retrieval-Augmented Generation (RAG). Skilled in building LLM application workflows, integrating model APIs, processing documents, generating embeddings, and implementing semantic retrieval with vector databases. Strong foundation in data preprocessing, feature engineering, model training, and evaluation using Scikit-learn, Pandas, NumPy, TensorFlow, and PyTorch. Familiar with LangChain, OpenAI APIs, Hugging Face, FastAPI, Flask, AWS, Docker, NVIDIA NeMo, and NVIDIA NIM."
  },
  highlights: [
    ["Based in", "Bengaluru, India"],
    ["Primary focus", "AI / ML & Generative AI"],
    ["Core language", "Python"]
  ],
  skills: [
    { title: "Programming", items: ["Python", "SQL", "OOP", "Data Structures & Algorithms"] },
    { title: "Machine Learning", items: ["Supervised & Unsupervised Learning", "Data Preprocessing", "EDA", "Feature Engineering", "Model Training & Evaluation", "Hyperparameter Tuning", "Scikit-learn", "XGBoost"] },
    { title: "Deep Learning", items: ["Neural Networks", "CNN", "RNN", "Autoencoders", "TensorFlow", "PyTorch"] },
    { title: "Generative AI & LLMs", items: ["Generative AI", "LLMs", "GPT", "OpenAI API", "Hugging Face", "Prompt Engineering", "Tokenization", "Embeddings"] },
    { title: "RAG & Vector Search", items: ["RAG", "LangChain", "Document Loading", "Text Chunking", "FAISS", "ChromaDB", "Pinecone", "Semantic Search", "Similarity Search"] },
    { title: "Backend, Cloud & Evaluation", items: ["FastAPI", "Flask", "REST APIs", "JSON", "Streamlit", "Git", "GitHub", "Linux", "AWS", "Docker", "LLM Response Evaluation", "Prompt Testing", "Hallucination Identification", "Retrieval Relevance"] }
  ],
  experience: [
    {
      company: "NVIDIA Graphics Pvt. Ltd.",
      role: "Associate AI/ML Engineer",
      period: "October 2025 – August 2026",
      location: "Bengaluru, India",
      summary: "Contributed to AI/ML and Generative AI workflows involving large language models and retrieval-augmented generation concepts.",
      bullets: [
        "Used Python and LangChain to develop and connect components of LLM application workflows.",
        "Worked with document ingestion and preparation steps, including text extraction, chunking, embedding generation and retrieval for RAG workflows.",
        "Used FAISS and ChromaDB for vector storage, similarity search and semantic retrieval.",
        "Integrated LLM capabilities through OpenAI APIs and explored Hugging Face models and libraries for NLP and transformer-based applications.",
        "Applied prompt design and response evaluation practices to assess contextual relevance, answer quality and potential hallucinations.",
        "Worked with API development concepts using FastAPI/Flask and REST interfaces; gained exposure to NVIDIA AI, AWS and Docker."
      ]
    },
    {
      company: "Salesforce",
      role: "Salesforce Developer Intern",
      period: "May 2025 – July 2025",
      location: "",
      summary: "Worked in a Salesforce application development environment.",
      bullets: [
        "Worked with Apex, Visualforce, Lightning Web Components (LWC) and SOQL.",
        "Developed and modified application components and gained experience with REST API integrations and JSON-based data exchange.",
        "Practiced debugging and working within structured software development workflows."
      ]
    }
  ],
  projects: [
    {
      number: "01",
      title: "Optimized Spam Detection",
      subtitle: "Bio-inspired optimization · Autoencoder · XGBoost",
      description: "Built a machine learning workflow to classify email messages as spam or legitimate, combining text preprocessing, feature extraction and classification.",
      bullets: ["Performed text preprocessing and TF-IDF feature extraction.", "Explored Autoencoder-based feature representation.", "Applied XGBoost and evaluated model performance using classification metrics."],
      tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "TF-IDF", "Autoencoder", "XGBoost"],
      link: ""
    },
    {
      number: "02",
      title: "Face Mask Detection",
      subtitle: "Computer vision · CNN",
      description: "Developed an image-classification workflow to detect whether a person was wearing a face mask.",
      bullets: ["Prepared image data for model training and evaluation.", "Used a CNN model with TensorFlow/Keras.", "Used OpenCV for image processing and evaluated predictions on test images."],
      tags: ["Python", "TensorFlow", "Keras", "OpenCV", "CNN"],
      link: ""
    }
  ],
  education: [
    { qualification: "B.Tech, Computer Science and Engineering", institution: "Sree Vidyanikethan Engineering College, Tirupati", detail: "CGPA: 8.3 / 10", year: "Graduated April 2025" },
    { qualification: "Diploma, Electrical & Electronics Engineering", institution: "Government Polytechnic College, Rayachoty", detail: "CGPA: 80 / 100", year: "Graduated August 2022" },
    { qualification: "SSC (10th)", institution: "AP Model School, Ramapuram", detail: "CGPA: 8.3 / 10", year: "2019" }
  ],
  certifications: [
    { name: "Tata iQ – GenAI Powered Data Analytics Job Simulation", provider: "Forage", date: "October 2026", detail: "Exploratory data analysis, data preprocessing, risk profiling, ethical AI and agentic AI strategy." },
    { name: "Data Analytics", provider: "Coursera", date: "", detail: "" },
    { name: "AP SSC Vocational – IT", provider: "", date: "", detail: "" }
  ]
};