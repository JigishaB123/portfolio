export const projects = [
    {
      id: 1,
      title: "RAG-DocQA: Production RAG pipeline",
      image: "/images/rag-doc.png",
      description: [
        "Built a Retrieval-Augmented Generation (RAG) system that answers questions over PDFs and text documents with page-level citations, using Ollama (Qwen2.5 7B) and ChromaDB",
        "Engineered table-aware PDF extraction, structure-aware chunking, hybrid search (BM25) and cross-encoder reranking, raising answer accuracy from 76% to 89% with zero hallucinated answers",
        "Shipped as a streaming FastAPI service and gated releases on a 51-question retrieval and answer evaluation in GitHub Actions CI",
      ],
      tech: ["Python", "RAG", "Ollama", "ChromaDB", "FastAPI", "Docker", "GitHub Actions", "PyMuPDF"],
      github: "https://github.com/JigishaB123/RAG-DocsQA",
      year: "2026"
    },
    {
      id: 2,
      title: "ReplateAI",
      image: "/images/replateai.png",
      description: [
        "Built a full-stack mobile app with a React Native frontend, Node.js REST API, and Python FastAPI microservice — uses GPT-4.1-mini vision to identify fridge ingredients from photos and generates personalized recipes with in-app Walmart grocery ordering for missing items"
      ],
      tech: ["React Native", "Expo", "Node.js", "Python", "FastAPI", "Firebase", "AWS S3", "OpenAI"],
      year: "2026"
    },
    {
      id: 3,
      title: "CloudFileVault: Cloud Native Application",
      image: "/images/cloud-project.png",
      description: [
        "Developed a secure Node.js file storage app on AWS (EC2, RDS, S3, CloudWatch) with encrypted access",
        "Automated infrastructure and deployments with Terraform and GitHub Actions, including IAM, KMS, AMI and AutoScaling setup",
      ],
      tech: ["AWS", "Node.js", "REST API", "Sequelize", "Jest", "MySQL", "Terraform"],
      github: "https://github.com/orgs/CloudnativeOrg/repositories",
      year: "2025"
    },
    {
      id: 4,
      title: "BudgetBuddy",
      image: "/images/tracker.png",
      description: [
        "Built a React.js and Material UI group expense app with Node.js/Express REST APIs (MVC) for user and expense management",
        "Integrated OpenAI APIs for automated receipt extraction and secured backend services using JWT authentication",
      ],
      tech: ["React", "Material UI", "Node.js", "OpenAPI", "Express", "Chart.js", "MongoDB"],
      year: "2024"
    },
    {
      id: 5,
      title: "CareerForge",
      image: "/images/careerforge-banner.png",
      description: [
        "Built a Java Swing career portal connecting students and companies, implementing 8 Gang-of-Four design patterns"
      ],
      tech: ["Java 17", "Swing", "Design Patterns", "Maven"],
      year: "2026"
    },
    {
      id: 6,
      title: "Finance Management System",
      image: "/images/finance.jpg",
      description: [
        "Built a modular finance management application using Java and JavaFX, supporting budgeting, transaction tracking, and financial analysis",
        "Applied OOP and design patterns (MVC, Factory) to create scalable components with interactive data visualizations"
      ],
      tech: ["Java", "JavaFX", "Design Patterns", "MySQL"],
      year: "2024"
    }
  ];