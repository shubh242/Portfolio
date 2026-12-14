import { SeverityNumber } from "@opentelemetry/api-logs";
import type { Logger } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

// Server-side only. Dedicated PostHog logger: only lines emitted through it are exported,
// the app's existing console output is untouched.
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

type GlobalWithProvider = typeof globalThis & { __posthogLoggerProvider?: LoggerProvider | null };
const g = globalThis as GlobalWithProvider;

function createProvider(): LoggerProvider | null {
	if (!token || !host) {
		if (process.env.NODE_ENV !== "production") {
			const missing = !token ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN" : "NEXT_PUBLIC_POSTHOG_HOST";
			console.warn(
				`${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
			);
		}
		return null;
	}
	return new LoggerProvider({
		resource: resourceFromAttributes({ "service.name": "portfolio" }),
		processors: [
			new BatchLogRecordProcessor({
				exporter: new OTLPLogExporter({
					url: `${host.replace(/\/$/, "")}/i/v1/logs`,
					headers: {
						Authorization: `Bearer ${token}`,
						"Content-Type": "application/json",
					},
				}),
			}),
		],
	});
}

// Share one provider across the instrumentation and page bundles
if (g.__posthogLoggerProvider === undefined) {
	g.__posthogLoggerProvider = createProvider();
}

export const loggerProvider = g.__posthogLoggerProvider;

// Logger taken from the LoggerProvider itself (not the global logs API)
const logger: Logger | null = loggerProvider ? loggerProvider.getLogger("portfolio") : null;

export function logInfo(body: string, attributes?: Record<string, string | number | boolean>) {
	try {
		logger?.emit({ body, severityNumber: SeverityNumber.INFO, severityText: "INFO", attributes });
	} catch {
		// logging must never affect the app
	}
}
