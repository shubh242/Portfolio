export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  repository?: string;
  focus: string;
  sections: { title: string; paragraphs: string[] }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "agentforge",
    title: "AgentForge: evidence-driven incident investigation",
    summary: "A Slack-native, MCP-backed investigation engine that combines a planning loop, tools, and retrieval to help assemble incident context.",
    repository: "https://github.com/shubh242/AgentForge",
    focus: "Tool orchestration · Retrieval · Backend engineering",
    sections: [
      { title: "The problem", paragraphs: ["Incident investigation requires connecting information from different sources. A plausible explanation is not enough: the investigation needs supporting evidence that an engineer can inspect."] },
      { title: "How the implementation is structured", paragraphs: ["The Python backend uses FastAPI and Pydantic, with an MCP server exposing investigation tools. A ReAct-style planning loop coordinates model reasoning with tool calls.", "Retrieval uses Qdrant-backed vector search with keyword fallbacks. Incident postmortems, service ownership, and documentation provide context for an investigation. Parallel tool dispatch and deduplication support the multi-tool workflow."] },
      { title: "Engineering considerations", paragraphs: ["Tool orchestration and retrieval solve different problems. Tools fetch context; retrieval helps locate relevant prior evidence. Keeping those responsibilities explicit makes the investigation easier to inspect than a single opaque model response.", "Retrieved evidence can be incomplete or unrelated. A useful report should distinguish an observed fact from a hypothesis and preserve links to supporting sources. A cited explanation is not, by itself, a verified root cause."] },
      { title: "Evaluation and performance", paragraphs: ["The evaluation harness covers 20 incident scenarios and measures tool-call precision, recall, latency, and execution cost. Recorded benchmark measurements include 27.6 seconds mean latency and an average execution cost of $0.0017 per task.", "These are benchmark measurements, not claims about production incident-resolution time or customer adoption."] },
      { title: "Evidence and current limits", paragraphs: ["The linked repository is the implementation reference. This overview describes its structure; it does not claim a measured reduction in incident-resolution time, production adoption, or independently validated root-cause accuracy.", "The project is an investigation engine rather than a hosted public demo. Review the source for the current tool definitions and provider configuration."] },
    ],
  },
  {
    slug: "clinicops-copilot",
    title: "ClinicOps Copilot: grounded voice troubleshooting",
    summary: "A real-time voice and text assistant that turns equipment-troubleshooting questions into guidance grounded in device manuals and standard operating procedures.",
    repository: "https://github.com/shubh242/clinicops-copilot",
    focus: "Real-time interaction · Retrieval-augmented generation · Applied AI",
    sections: [
      { title: "The problem", paragraphs: ["Clinic staff often need to navigate device manuals and operating procedures while troubleshooting equipment issues. Finding relevant instructions during an incident can be slow and disruptive."] },
      { title: "What I built", paragraphs: ["A real-time voice and text copilot that converts troubleshooting questions into structured guidance using Amazon Bedrock, Transcribe, Polly, and Socket.IO."] },
      { title: "How it works", paragraphs: ["A retrieval-augmented generation pipeline searches device manuals and SOPs using FAISS, supplies relevant context to the model, and maintains conversational diagnostic state across interactions."] },
      { title: "Engineering considerations", paragraphs: ["The system separates conversational interaction, document retrieval, and AI inference. This makes individual components easier to test and helps preserve context during multi-step troubleshooting."] },
      { title: "Current scope", paragraphs: ["An AI-assisted equipment troubleshooting prototype combining voice interaction and retrieval-augmented guidance. Intended for technical demonstration rather than clinical decision-making."] },
    ],
  },
  {
    slug: "llm-brittleness",
    title: "LLM brittleness: measuring stability beyond accuracy",
    summary: "A reproducible evaluation framework for testing how predictions change when the wording or presentation of a prompt changes.",
    repository: "https://github.com/shubh242/LLM-Brittleness-Reproducibility",
    focus: "Evaluation design · Reproducibility · Applied AI",
    sections: [
      { title: "The problem", paragraphs: ["A model can score well on one prompt and produce a different answer after a small edit. Single-prompt accuracy does not show whether the prediction is stable across alternate presentations of the same task."] },
      { title: "The evaluation pipeline", paragraphs: ["The framework covers natural-language inference with MNLI, sentiment classification with SST-2, science questions with ARC Easy, and a synthetic retrieval-selection task.", "It compares base prompts with template rewrites, paraphrases, token-level formatting edits, and persona or user-profile context. These perturbation families are tracked separately rather than assumed to have identical effects."] },
      { title: "What gets measured", paragraphs: ["Outputs include base accuracy, consistency, sensitivity, flip rate, and parse-failure rate. Retrieval experiments also examine how changing the presented evidence affects the selected answer.", "Per-run JSONL records, aggregate CSVs, and charts make it possible to inspect individual responses as well as summary metrics. Run-specific results are preferable to presenting one unexplained score as a universal property of a model."] },
      { title: "Interpretation and limitations", paragraphs: ["A stable model can be consistently wrong; accuracy and consistency need to be read together. Formatting failures should also be separated from incorrect predictions.", "Results depend on the dataset, prompt family, provider, and model version. The repository is the source for running the experiments; this overview does not report an independently reproduced benchmark or a general model ranking."] },
    ],
  },
];
