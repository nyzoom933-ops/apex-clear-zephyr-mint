import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/fixed-income")({
  beforeLoad: () => {
    throw redirect({ href: "/#fixed-income" });
  },
});
