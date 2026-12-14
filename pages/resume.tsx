import posthog from "posthog-js";
import styles from "@/styles/ResumePage.module.css";

const ResumePage = () => {
	const resumeUrl = "/Shubh_Sanghvi_Resume.pdf";

	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<h1 className={styles.title}>Resume</h1>
				<div className={styles.buttonGroup}>
					<a
						href={resumeUrl}
						download="Shubh_Sanghvi_Resume.pdf"
						className={styles.downloadButton}
						onClick={() => posthog.capture("resume_downloaded")}
					>
						⬇ Download PDF
					</a>
					<a
						href={resumeUrl}
						target="_blank"
						rel="noopener noreferrer"
						className={styles.openButton}
						onClick={() => posthog.capture("resume_opened_in_new_tab")}
					>
						Open in New Tab ↗
					</a>
				</div>
			</div>
			<div className={styles.iframeContainer}>
				<iframe
					src={resumeUrl}
					className={styles.iframe}
					title="Resume PDF Viewer"
				/>
			</div>
		</div>
	);
};

export async function getStaticProps() {
	return {
		props: { title: "Resume" },
	};
}

export default ResumePage;
