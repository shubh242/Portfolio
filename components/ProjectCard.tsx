import Image from "next/image";
import Link from "next/link";
import { VscArrowRight, VscGithubAlt, VscLinkExternal, VscMail, VscPlayCircle } from "react-icons/vsc";
import posthog from "posthog-js";
import { Project } from "@/types";
import styles from "@/styles/ProjectCard.module.css";

const ProjectCard = ({ project }: { project: Project }) => {
  const isGithub = !!project.link && project.link.includes("github.com");
  const isRepository = !!project.link && isGithub && project.link.replace(/\/$/, "").split("/").length > 4;
  const repositoryUrl = isRepository ? project.link : undefined;
  const paperUrl = project.link && !isGithub ? project.link : undefined;
  const isVideoDemo = !!project.demo && /drive\.google\.com|youtube\.com|youtu\.be|vimeo\.com/.test(project.demo);
  const hasExternalActions = !!project.demo || !!project.caseStudy || !!repositoryUrl || !!paperUrl;
  const trackLink = (linkType: string) => posthog.capture("project_link_clicked", { link_type: linkType, project_title: project.title, project_slug: project.slug });
  return (
    <article className={styles.card}>
      <div className={styles.heading}>
        <Image src={project.logo} alt="" width={32} height={32} className={styles.logo} />
        <h3 className={styles.title}>{project.title}</h3>
      </div>
      <p className={styles.description}>{project.description}</p>
      <div className={styles.actions}>
        {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" onClick={() => trackLink(isVideoDemo ? "video_demo" : "live_demo")} className={`${styles.link} ${styles.primaryLink}`}>{isVideoDemo ? <VscPlayCircle aria-hidden="true" /> : <VscLinkExternal aria-hidden="true" />} {isVideoDemo ? "Watch demo" : "Live demo"}<span className="sr-only"> for {project.title} (opens in a new tab)</span></a>}
        {project.caseStudy && <Link href={project.caseStudy} onClick={() => trackLink("case_study")} className={styles.link}>Technical overview <VscArrowRight aria-hidden="true" /></Link>}
        {repositoryUrl && <a href={repositoryUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackLink("source_code")} className={styles.link}><VscGithubAlt aria-hidden="true" /> Source code<span className="sr-only"> for {project.title} (opens in a new tab)</span></a>}
        {paperUrl && <a href={paperUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackLink("paper")} className={styles.link}><VscLinkExternal aria-hidden="true" /> Read paper<span className="sr-only"> (opens in a new tab)</span></a>}
        {!hasExternalActions && <a href={`mailto:shubhsanghvi242@gmail.com?subject=${encodeURIComponent(`Tell me about ${project.title}`)}`} onClick={() => trackLink("discuss_project")} className={styles.link}><VscMail aria-hidden="true" /> Discuss this project</a>}
      </div>
      {project.metrics?.length ? <p className={styles.metrics} aria-label="Project metrics">{project.metrics.join(" · ")}</p> : null}
      {!!project.tags?.length && <ul className={styles.tags} aria-label="Technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
    </article>
  );
};
export default ProjectCard;
