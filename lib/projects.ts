export type Project = {
  name: string;
  description: string;
  liveUrl: string;
  status: "live" | "in progress";
  buildNote?: string;
  accessNote?: string;
};

export const projects: Project[] = [
  {
    name: "Story Bank",
    description:
      "A tagged, searchable repository of behavioral (STAR-format) interview stories — replaces scattered notes with a real filterable browse view, built to prep faster during an active job search.",
    liveUrl: "https://story-bank-xi.vercel.app",
    status: "live",
    buildNote:
      "Built solo via a six-agent Claude Code pipeline — Master Controller, Dev Team, QA1, Pipeman, GroundTruth — each sprint gated on a passing code audit and a live test against the real deploy before it counts as done.",
    accessNote: "Password-protected single-user tool — the live link shows the real login gate.",
  },
];
