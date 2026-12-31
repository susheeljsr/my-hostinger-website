import { createFileRoute } from "@tanstack/react-router";
import { BoardPage } from "@/components/site";

export const Route = createFileRoute("/board")({
  head: () => ({
    meta: [{ title: "Board Profile · Susheel Kumar, Independent Director Aspirant" }],
  }),
  component: BoardPage,
});
