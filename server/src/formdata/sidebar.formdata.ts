import type { SidebarConfig } from "../types/sidebar.types.js";

export const sidebarFormData: SidebarConfig = {
  title: "TaskFlow",
  sections: [
    {
      id: "overview",
      label: "Overview",
      description:
        "Get an overview of your projects, tasks, and team activity.",
      route: "/overview",
    },
    {
      id: "tasks",
      label: "My Tasks",
      description:
        "View and manage your assigned tasks, priorities, and deadlines.",
      route: "/tasks",
    },
    {
      id: "projects",
      label: "Projects",
      description:
        "Create projects, organize work, and track project progress.",
      route: "/projects",
    },
    {
      id: "calendar",
      label: "Calendar",
      description: "Track upcoming deadlines, meetings, and scheduled tasks.",
      route: "/calendar",
    },
    {
      id: "team",
      label: "Team",
      description: "Manage team members, assignments, and collaboration.",
      route: "/team",
    },
    {
      id: "settings",
      label: "Settings",
      description:
        "Manage your profile, workspace preferences, and notifications.",
      route: "/settings",
    },
  ],
};
