import {
	VscEye,
	VscRepoForked,
	VscStarEmpty,
	VscGithubAlt,
	VscLinkExternal,
	VscTypeHierarchy,
} from "react-icons/vsc";

import posthog from "posthog-js";

import { Repo } from "@/types";

import styles from "@/styles/RepoCard.module.css";

interface RepoCardProps {
	repo: Repo;
}

const RepoCard = ({ repo }: RepoCardProps) => {
	return (
		<div className={styles.card}>
			<div className={styles.cardHeader}>
				<h3 className={styles.title}>{repo.name}</h3>
				{repo.language && (
					<div className={styles.language}>
						<VscTypeHierarchy className={styles.languageIcon} />
						<span>{repo.language}</span>
					</div>
				)}
			</div>
			<div className={styles.stats}>
				<div>
					<div>
						<VscStarEmpty className={styles.icon} />
						{repo.stargazers_count}
					</div>
					<div>
						<VscRepoForked className={styles.icon} />
						{repo.forks}
					</div>
					<div>
						<VscEye className={styles.icon} />
						{repo.watchers}
					</div>
				</div>
				<div>
					<a
						href={repo.html_url}
						target="_blank"
						rel="noopener noreferrer"
						title="View Repository"
						onClick={() =>
							posthog.capture("repo_link_clicked", {
								link_type: "repository",
								repo_name: repo.name,
							})
						}
					>
						<VscGithubAlt className={styles.icon} />
					</a>
					{repo.homepage && (
						<a
							href={repo.homepage}
							target="_blank"
							rel="noopener noreferrer"
							title="Visit Live Site"
							onClick={() =>
								posthog.capture("repo_link_clicked", {
									link_type: "live_site",
									repo_name: repo.name,
								})
							}
						>
							<VscLinkExternal className={styles.icon} />
						</a>
					)}
				</div>
			</div>
		</div>
	);
};

export default RepoCard;
