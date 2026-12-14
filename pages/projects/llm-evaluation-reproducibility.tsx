import type { GetServerSideProps } from "next";
import { logInfo } from "../../lib/posthogLogger";

export const getServerSideProps: GetServerSideProps = async () => {
  logInfo("legacy project URL redirected", {
    from: "/projects/llm-evaluation-reproducibility",
    to: "/projects/llm-brittleness",
  });
  return {
    redirect: {
      destination: "/projects/llm-brittleness",
      permanent: true,
    },
  };
};

export default function LlmEvaluationReproducibilityRedirect() {
  return null;
}
