import type { GetServerSideProps } from "next";

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: {
    destination: "/projects/llm-brittleness",
    permanent: true,
  },
});

export default function LlmEvaluationReproducibilityRedirect() {
  return null;
}
