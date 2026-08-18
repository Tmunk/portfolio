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
    accessNote: "Password-protected single-user tool — the live link shows the real login gate.",
  },
  {
    name: "Session Analyzer Web",
    description:
      "Browser-based tutoring session report analyzer, runs entirely client-side (stlite/Pyodide) so uploaded files never leave the browser.",
    liveUrl: "https://session-analyzer-web.vercel.app",
    status: "live",
  },
  {
    name: "Client Health Dashboard",
    description:
      "AI-augmented client health scoring dashboard — a 100-point account risk model with an AI summary layer. A synthetic-data rebuild of a real CS Ops tool.",
    liveUrl: "https://tmunk.github.io/client-health-dashboard/",
    status: "live",
  },
  {
    name: "SessionHub Support Assistant",
    description:
      "Self-serve support assistant grounded in a knowledge base — answers only from KB articles, cites sources, and escalates anything it can't resolve. A synthetic demo exploring the same problem as real B2C support automation work.",
    liveUrl: "https://tmunk.github.io/sessionhub-support-assistant/",
    status: "live",
  },
  {
    name: "QuadC CSV Tool",
    description:
      "Browser-based tool for cleaning up messy CSV exports — pick which columns to keep, reorder them, and download a clean version.",
    liveUrl: "https://tmunk.github.io/quadc-csv-tool/",
    status: "live",
  },
];
