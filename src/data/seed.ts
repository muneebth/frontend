import { Board } from "@/types/kanban";
import { v4 as uuidv4 } from "uuid";

export const seedBoard: Board = {
  columns: [
    {
      id: uuidv4(),
      name: "Backlog",
      cards: [
        {
          id: uuidv4(),
          title: "User research interviews",
          details: "Conduct 5 user interviews to validate the onboarding flow assumptions.",
          dueDate: "2026-04-10",
        },
        {
          id: uuidv4(),
          title: "Competitor analysis",
          details: "Analyse 3 competing products and document key differentiators.",
          dueDate: "2026-04-14",
        },
        {
          id: uuidv4(),
          title: "Define API contract",
          details: "Draft OpenAPI spec for the notifications endpoint.",
        },
      ],
    },
    {
      id: uuidv4(),
      name: "To Do",
      cards: [
        {
          id: uuidv4(),
          title: "Design system tokens",
          details: "Set up colour, spacing, and typography tokens in Figma and CSS.",
          dueDate: "2026-04-08",
        },
        {
          id: uuidv4(),
          title: "Set up CI pipeline",
          details: "Configure GitHub Actions for lint, test, and build on every PR.",
        },
      ],
    },
    {
      id: uuidv4(),
      name: "In Progress",
      cards: [
        {
          id: uuidv4(),
          title: "Kanban board UI",
          details: "Build drag-and-drop board with 5 columns and card management.",
          dueDate: "2026-04-03",
        },
        {
          id: uuidv4(),
          title: "Authentication flow",
          details: "Implement sign-up, login, and session persistence with Supabase.",
          dueDate: "2026-04-07",
        },
      ],
    },
    {
      id: uuidv4(),
      name: "Review",
      cards: [
        {
          id: uuidv4(),
          title: "Dashboard analytics",
          details: "PR open for review — charts showing weekly active users.",
          dueDate: "2026-04-04",
        },
        {
          id: uuidv4(),
          title: "Accessibility audit",
          details: "WCAG 2.1 AA compliance review for all primary flows.",
        },
      ],
    },
    {
      id: uuidv4(),
      name: "Done",
      cards: [
        {
          id: uuidv4(),
          title: "Project scaffolding",
          details: "Next.js app created with TypeScript, ESLint, and directory structure.",
          dueDate: "2026-04-01",
        },
        {
          id: uuidv4(),
          title: "Requirements doc",
          details: "Business and technical requirements approved by stakeholders.",
          dueDate: "2026-03-31",
        },
      ],
    },
  ],
};
