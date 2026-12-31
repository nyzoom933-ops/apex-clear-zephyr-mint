import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/approach")({
  beforeLoad: () => {
    throw redirect({ href: "/#approach" });
  },
});
