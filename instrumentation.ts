export async function register() {
	if (process.env.NEXT_RUNTIME !== "nodejs") return;

	const { loggerProvider, logInfo } = await import("./lib/posthogLogger");

	// Emit and move on: batching sends in the background, never blocking boot
	logInfo("portfolio server started", { runtime: "nodejs" });

	// Flush only at shutdown
	if (loggerProvider) {
		process.once("SIGTERM", () => {
			loggerProvider.shutdown().catch(() => {});
		});
	}
}
