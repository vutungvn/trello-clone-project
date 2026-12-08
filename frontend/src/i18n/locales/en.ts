// Fallback language: every key must exist here (GD-46).
export const en = {
  screens: {
    register: "Create an account",
    login: "Log in",
    boards: "My boards",
    board: "Kanban board",
    card: "Card details",
    profile: "Profile",
    profileSecurity: "Password and security",
    notFound: "Board not found",
  },
  common: {
    underConstruction: "This screen is being built.",
    screenNav: "Screens",
  },
  language: {
    label: "Language",
    triggerLabel: "Language: {{name}}",
  },
  comingSoon: "Coming soon",
  time: {
    justNow: "Just now",
    minutesAgo: "{{count}}m ago",
    hoursAgo: "{{count}}h ago",
    yesterday: "Yesterday",
    daysAgo: "{{count}} days ago",
    today: "Today",
    at: "at",
  },
  dueStatus: {
    overdue: "Overdue",
    dueSoon: "Due soon",
    complete: "Complete",
  },
} as const;

type DeepString<T> = { [K in keyof T]: T[K] extends string ? string : DeepString<T[K]> };

export type Messages = DeepString<typeof en>;
