import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: ({ context }) => { throw redirect({ to: "/$market", params: { market: context.market } }); },
});
