import type { Project } from "@/types";
export type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "AgentForge — Slack Incident Triage Agent",
    description: "Built a Slack-native AI incident-triage agent using MCP, tool orchestration, and RAG to investigate deployments, commits, alerts, and logs. Benchmarked at 27.6s mean latency and $0.0017 per task across a 20-scenario evaluation harness.",
    logo: "/logos/agentforge.png",
    link: "https://github.com/shubh242/AgentForge",
    demo: "https://drive.google.com/file/d/1olToBJGLi9QVPGfcB1JOxBi7VSI_NHBj/view?usp=drive_link",
    slug: "agentforge",
    caseStudy: "/projects/agentforge",
    tags: ["Python", "FastAPI", "MCP", "Qdrant", "RAG", "Slack"],
    metrics: ["27.6s mean latency", "$0.0017 per task", "20-scenario evaluation"],
  },
  {
    title: "ClinicOps Copilot — AI Voice Troubleshooting Assistant",
    description: "Built a real-time voice and text assistant that helps clinic staff troubleshoot medical equipment using AI-generated guidance grounded in device manuals and standard operating procedures.",
    logo: "/logos/clinicops.png",
    link: "https://github.com/shubh242/clinicops-copilot",
    demo: "https://clinicops-copilot.vercel.app",
    slug: "clinicops-copilot",
    caseStudy: "/projects/clinicops-copilot",
    tags: ["React", "Flask", "Socket.IO", "Amazon Bedrock", "FAISS", "RAG"],
  },
  {
    title: "LLM Reproducibility Framework",
    description: "Built a Python-based evaluation framework to investigate how prompt variations, formatting changes, and contextual perturbations affect LLM reliability across classification, reasoning, and retrieval tasks.",
    logo: "/logos/llm-brittleness.png",
    link: "https://github.com/shubh242/LLM-Brittleness-Reproducibility",
    slug: "llm-brittleness",
    caseStudy: "/projects/llm-brittleness",
    tags: ["Python", "LLM Evaluation", "Research"],
  },
  {
    title: "TaskFlow",
    description: "A distributed webhook-delivery queue with exponential-backoff retries, a dead-letter queue, per-customer partitioning, and idempotent workers.",
    logo: "/logos/taskflow.png",
    slug: "taskflow",
    tags: ["Kafka", "Redis", "Kubernetes", "Python"],
  },
  {
    title: "Concurrency Control as a Service",
    description: "An optimistic concurrency-control certifier in Go, with read-set validation, conflict detection, MVCC versions, and epoch-based batch certification.",
    logo: "/logos/ccaas.png",
    slug: "concurrency-control-as-a-service",
    tags: ["Go", "Distributed Systems", "MVCC"],
  },
  {
    title: "Odonata",
    description: "A Django project and team-management platform with task auctions, peer recognition, and points-based analytics. Built with the HungoverDjango team.",
    logo: "/logos/odonata.png",
    slug: "odonata",
    tags: ["Django", "Python", "PostgreSQL"],
  },
];
