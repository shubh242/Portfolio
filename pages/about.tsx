import styles from "@/styles/AboutPage.module.css";

const skillGroups: { category: string; items: string[] }[] = [
	{
		category: "Languages",
		items: ["Python", "TypeScript", "JavaScript", "Java", "Kotlin", "Go", "SQL", "Apex"],
	},
	{
		category: "Backend & APIs",
		items: ["FastAPI", "Flask", "Node.js", "Express", "Django", "REST APIs", "GraphQL", "WebSockets", "Microservices"],
	},
	{
		category: "Frontend",
		items: ["React", "Next.js", "Angular", "Lightning Web Components"],
	},
	{
		category: "Cloud & DevOps",
		items: ["AWS", "ECS", "S3", "Lambda", "DynamoDB", "Textract", "Bedrock", "Docker", "Kubernetes", "Terraform", "CI/CD"],
	},
	{
		category: "Data & Messaging",
		items: ["PostgreSQL", "MongoDB", "Redis", "Kafka", "SQS", "Qdrant", "FAISS"],
	},
	{
		category: "AI Engineering",
		items: ["AI Agents", "MCP", "Tool Calling", "RAG", "Vector Search", "Embeddings", "LLM Evaluation", "Model Inference"],
	},
];

const AboutPage = () => {
	return (
		<div className={styles.container}>
			<div className={styles.content}>
				<h1 className={styles.title}>Shubh Sanghvi</h1>
				<div className={styles.subtitle}>Software Engineer</div>

				<div className={styles.aboutContent}>
					<section className={styles.section}>
						<p className={styles.paragraph}>
							Hey! I&apos;m a software engineer based in the Bay
							Area, California. I enjoy building backend systems,
							cloud infrastructure, and AI-powered applications
							that solve real engineering problems.
						</p>
						<p className={styles.paragraph}>
							My experience spans production engineering at Amazon
							and Deloitte, along with LLM reliability and
							reproducibility research at San José State
							University. I&apos;ve worked on document-processing
							automation, asynchronous services, API integrations,
							AI agents, retrieval systems, and evaluation
							infrastructure.
						</p>
						<p className={styles.paragraph}>
							I care about building systems that are reliable,
							measurable, and maintainable, whether that&apos;s
							reducing processing latency, automating complex
							workflows, or understanding how AI systems behave
							when their inputs change.
						</p>
					</section>

					<section className={styles.section}>
						<h2 className={styles.sectionTitle}>Experience</h2>

						<div className={styles.experienceBlock}>
							<p className={styles.highlight}>
								San José State University
							</p>
							<p className={styles.roleLocation}>
								Research Assistant | San Jose, CA · August 2026 – Present
							</p>
							<ul className={styles.bulletList}>
								<li>
									Engineered a Python-based LLM evaluation
									framework supporting controlled prompt
									experiments across OpinionQA and SimpleQA
									Verified, with automated inference, response
									scoring, and reproducible experiment logging.
								</li>
								<li>
									Developed LLM evaluation and observability
									workflows for response consistency, semantic
									drift, factual correctness, and framing
									sensitivity, incorporating scientific
									preflight checks and human-adjudication
									support.
								</li>
								<li>
									Designed a 1,350-generation benchmark across 3
									target LLMs and 2 datasets, validating the
									research infrastructure through 189 automated
									tests and controlled Gemini experiments.
								</li>
							</ul>
						</div>
						<br />

						<div className={styles.experienceBlock}>
							<p className={styles.highlight}>Amazon</p>
							<p className={styles.roleLocation}>
								Software Engineering Intern | Seattle, WA · May
								2025 – August 2025
							</p>
							<ul className={styles.bulletList}>
								<li>
									Owned end-to-end architecture, implementation,
									and production launch of an AWS-native I-9
									verification pipeline, reducing processing
									turnaround by 71% and replacing manual handoffs
									across three teams.
								</li>
								<li>
									Reduced OCR latency by 65% using bounded Kotlin
									coroutines for concurrent document retrieval,
									Textract processing, and data extraction.
								</li>
								<li>
									Engineered a fault-tolerant, event-driven
									pipeline using AWS ECS, S3, EventBridge, and
									CloudWatch to process 1M+ records under a 3 TPS
									API constraint, with idempotency, exponential
									backoff, and recovery mechanisms.
								</li>
								<li>
									Centralized document metadata in DynamoDB and
									automated S3 compliance reporting, reducing
									manual lookup effort by 75%.
								</li>
							</ul>
						</div>
						<br />

						<div className={styles.experienceBlock}>
							<p className={styles.highlight}>Deloitte USI</p>
							<p className={styles.roleLocation}>
								Software Engineer | Mumbai, India · September 2022
								– June 2024
							</p>
							<ul className={styles.bulletList}>
								<li>
									Cut computation time by 75% and improved
									responsiveness for 20K+ active users by
									refactoring full-stack CRM workflows across
									Lightning Web Components and Apex.
								</li>
								<li>
									Engineered backend services and REST/SOAP API
									integrations, maintaining 90% automated test
									coverage across production releases.
								</li>
								<li>
									Modernized legacy reporting into self-service
									analytics dashboards adopted by 50K+ users,
									improving access to operational insights across
									global business teams.
								</li>
								<li>
									Optimized data pipelines processing 250K+
									records, reducing execution time by 50% and
									eliminating 15+ hours of manual work weekly.
								</li>
							</ul>
						</div>
					</section>

					<section className={styles.section}>
						<h2 className={styles.sectionTitle}>Skills</h2>
						<div className={styles.skillsGrid}>
							{skillGroups.map((group) => (
								<div key={group.category} className={styles.skillGroup}>
									<p className={styles.skillCategory}>{group.category}</p>
									<div className={styles.skillPills}>
										{group.items.map((item) => (
											<span key={item} className={styles.skillPill}>
												{item}
											</span>
										))}
									</div>
								</div>
							))}
						</div>
					</section>

					<section className={styles.section}>
						<h2 className={styles.sectionTitle}>Education</h2>

						<div className={styles.educationBlock}>
							<p className={styles.highlight}>
								Master of Science in Computer Science
							</p>
							<p className={styles.roleLocation}>
								San José State University, San Jose, CA · May 2026
							</p>
						</div>

						<div className={styles.educationBlock}>
							<p className={styles.highlight}>
								Bachelor of Engineering in Computer Science
							</p>
							<p className={styles.roleLocation}>
								University of Mumbai, Mumbai, India · May 2022
							</p>
						</div>
					</section>

					<section className={styles.section}>
						<h2 className={styles.sectionTitle}>Beyond Code</h2>
						<p className={styles.paragraph}>
							In my free time, you can find me playing soccer,
							lounging on my couch with a game controller, or
							scarfing down more food than seems humanly possible.
							Whether I play soccer or any other sport, I am good
							enough not to become arrogant, but not too good to
							always be chosen whenever we select teams.
						</p>
						<p className={styles.paragraph}>
							I am always eager to explore something new, which
							includes exploring new dishes, the spicier the better.
							When the energy for being social is depleted, I either
							binge watch animes or enjoy some Netflix thriller and
							chill. Bottom line, I treat my leisure as I do my
							deployments, meaning that if you have any trouble with
							your code, I will help you fix it; however, afterward,
							let&apos;s go grab some tacos!
						</p>
					</section>
				</div>
			</div>
		</div>
	);
};

export async function getStaticProps() {
	return {
		props: { title: "About" },
	};
}

export default AboutPage;
