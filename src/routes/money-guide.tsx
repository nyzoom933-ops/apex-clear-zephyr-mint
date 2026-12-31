import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/money-guide")({
  beforeLoad: () => {
    throw redirect({ href: "/#rates" });
  },
});
