import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/advisors")({
  beforeLoad: () => {
    throw redirect({ href: "/#advisors" });
  },
});
