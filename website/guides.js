'use strict';

const fields = [
  {
    "name": "Software engineering",
    "icon": "code",
    "topics": [
      "Frontend Development",
      "React",
      "Backend Development",
      "System Design",
      "Distributed Systems",
      "Databases",
      "Algorithms and Data Structures",
      "Git and Collaboration",
      "Software Testing",
      "Mobile Development",
      "Containers and DevOps",
      "Cloud Engineering",
      "Cybersecurity"
    ]
  },
  {
    "name": "Design & product",
    "icon": "design",
    "topics": [
      "UI and UX Design",
      "Figma",
      "AI Product Design",
      "Product Management"
    ]
  },
  {
    "name": "Research",
    "icon": "research",
    "topics": [
      "Research Skills",
      "Research Methods",
      "Research Proposals",
      "Research Reproducibility",
      "Research Fellowships"
    ]
  },
  {
    "name": "AI tools",
    "icon": "tools",
    "topics": [
      "Claude Code",
      "AI IDEs",
      "Hugging Face",
      "Prompt Engineering",
      "AI Content Workflows"
    ]
  },
  {
    "name": "Agents",
    "icon": "agents",
    "topics": [
      "Agentic AI",
      "Agent Frameworks",
      "Agent Harness Engineering",
      "Agent Skills",
      "Multi-Agent Systems",
      "Context Engineering",
      "Model Context Protocol",
      "Tool Calling",
      "Structured Outputs",
      "Loop Engineering",
      "Agent Evaluation"
    ]
  },
  {
    "name": "ML & reinforcement learning",
    "icon": "ml",
    "topics": [
      "ML Engineering",
      "ML Foundations",
      "Math for ML",
      "Programming Foundations",
      "Feature Engineering",
      "Data Engineering",
      "Data Versioning",
      "MLOps",
      "Reinforcement Learning",
      "RL Environments",
      "RL for Language Models"
    ]
  },
  {
    "name": "LLMs & retrieval",
    "icon": "rag",
    "topics": [
      "LLM Engineering",
      "LLM Foundations",
      "RAG Pipelines",
      "RAG Evaluation",
      "Retrieval and Reranking",
      "Vector Search",
      "Fine-Tuning",
      "Inference and Serving",
      "Model Optimization",
      "Model Architecture",
      "Multimodal AI",
      "Synthetic Data"
    ]
  },
  {
    "name": "Quality & safety",
    "icon": "safety",
    "topics": [
      "Evaluation",
      "Evaluation Harness",
      "Observability",
      "Responsible AI",
      "AI Safety",
      "AI Security"
    ]
  },
  {
    "name": "Future research",
    "icon": "future",
    "topics": [
      "AGI Research",
      "Superintelligence Research",
      "World Models",
      "Embodied AI"
    ]
  }
];

const paths = [
  {
    "id": "fullstack",
    "title": "Full-stack developer",
    "description": "Frontend, React, APIs, databases and system design.",
    "steps": [
      "Frontend Development",
      "React",
      "Backend Development",
      "Databases",
      "Software Testing",
      "System Design"
    ]
  },
  {
    "id": "design",
    "title": "UI / UX designer",
    "description": "UX principles, Figma and AI product design.",
    "steps": [
      "UI and UX Design",
      "Figma",
      "AI Product Design"
    ]
  },
  {
    "id": "research",
    "title": "Research fellowship prep",
    "description": "Research reading, methods, reproducibility and proposals.",
    "steps": [
      "Research Skills",
      "Research Methods",
      "Research Reproducibility",
      "Research Proposals",
      "Research Fellowships"
    ]
  },
  {
    "id": "claude",
    "title": "Claude Code & AI IDEs",
    "description": "Claude Code, AI editors, harnesses and testing.",
    "steps": [
      "Claude Code",
      "AI IDEs",
      "Agent Harness Engineering",
      "Software Testing"
    ]
  },
  {
    "id": "agents",
    "title": "Agent & harness engineer",
    "description": "Agent architecture, context, tools and evaluation.",
    "steps": [
      "Agentic AI",
      "Model Context Protocol",
      "Context Engineering",
      "Loop Engineering",
      "Agent Evaluation",
      "Observability"
    ]
  },
  {
    "id": "ml",
    "title": "ML engineer",
    "description": "Math, ML systems, features and MLOps.",
    "steps": [
      "Math for ML",
      "ML Engineering",
      "Feature Engineering",
      "MLOps",
      "Research Reproducibility"
    ]
  },
  {
    "id": "rl",
    "title": "RL engineer",
    "description": "Reinforcement learning, environments and RLHF.",
    "steps": [
      "Reinforcement Learning",
      "RL Environments",
      "RL for Language Models"
    ]
  },
  {
    "id": "rag",
    "title": "RAG & inference engineer",
    "description": "Retrieval, evaluation, inference and observability.",
    "steps": [
      "RAG Pipelines",
      "Retrieval and Reranking",
      "RAG Evaluation",
      "Inference and Serving",
      "Observability"
    ]
  },
  {
    "id": "hf",
    "title": "Hugging Face practitioner",
    "description": "Hugging Face, transformers, fine-tuning and serving.",
    "steps": [
      "Hugging Face",
      "LLM Foundations",
      "Fine-Tuning",
      "Inference and Serving"
    ]
  },
  {
    "id": "future",
    "title": "Emerging AI research",
    "description": "AGI, world models, embodied AI and superintelligence.",
    "steps": [
      "AGI Research",
      "World Models",
      "Embodied AI",
      "Superintelligence Research",
      "Responsible AI"
    ]
  },
  {
    "id": "effective-ai",
    "title": "Effective AI user",
    "description": "Prompting, context, content and evaluation.",
    "steps": [
      "Prompt Engineering",
      "Context Engineering",
      "AI Content Workflows",
      "Evaluation"
    ]
  },
  {
    "id": "loops",
    "title": "Loop engineer",
    "description": "Feedback loops, harnesses and agent evaluation.",
    "steps": [
      "Loop Engineering",
      "Agent Harness Engineering",
      "Software Testing",
      "Agent Evaluation"
    ]
  },
  {
    "id": "serving",
    "title": "Inference engineer",
    "description": "Model architecture, serving and optimization.",
    "steps": [
      "Model Architecture",
      "Inference and Serving",
      "Model Optimization",
      "Observability"
    ]
  },
  {
    "id": "safety",
    "title": "Responsible AI practitioner",
    "description": "Responsible AI, evaluation, safety and security.",
    "steps": [
      "Responsible AI",
      "Evaluation",
      "AI Safety",
      "AI Security"
    ]
  }
];

const guides = [
  {
    "id": "claude",
    "title": "Claude Code",
    "description": "Subagents and coding workflows.",
    "steps": [
      "Claude Code",
      "Agent Harness Engineering",
      "Software Testing"
    ]
  },
  {
    "id": "parallel",
    "title": "Multiple Claude agents",
    "description": "Coordination, harnesses and evaluation.",
    "steps": [
      "Claude Code",
      "Agent Harness Engineering",
      "Agent Evaluation"
    ]
  },
  {
    "id": "cursor",
    "title": "Cursor & AI IDEs",
    "description": "Editor rules and context.",
    "steps": [
      "AI IDEs",
      "Context Engineering"
    ]
  },
  {
    "id": "copilot",
    "title": "VS Code agent mode",
    "description": "Copilot agent mode in the editor.",
    "steps": [
      "VS Code agent mode",
      "Context Engineering"
    ]
  },
  {
    "id": "hf",
    "title": "Hugging Face",
    "description": "Models, fine-tuning and serving.",
    "steps": [
      "Hugging Face",
      "Fine-Tuning",
      "Inference and Serving"
    ]
  },
  {
    "id": "figma",
    "title": "Figma",
    "description": "Auto layout and UX design.",
    "steps": [
      "Figma",
      "UI and UX Design"
    ]
  },
  {
    "id": "research",
    "title": "Research workflow",
    "description": "Papers, methods and proposals.",
    "steps": [
      "Research Skills",
      "Research Methods",
      "Research Reproducibility",
      "Research Proposals"
    ]
  },
  {
    "id": "prompt",
    "title": "Effective prompting",
    "description": "Prompts and context.",
    "steps": [
      "Prompt Engineering",
      "Context Engineering"
    ]
  },
  {
    "id": "loops",
    "title": "Agent loops & harnesses",
    "description": "Loop design and evaluation.",
    "steps": [
      "Loop Engineering",
      "Agent Harness Engineering",
      "Agent Evaluation"
    ]
  },
  {
    "id": "content",
    "title": "AI content workflow",
    "description": "AI-assisted writing and prompting.",
    "steps": [
      "AI Content Workflows",
      "Prompt Engineering"
    ]
  }
];
