import type { PatternKind } from "@/components/moire";

export type Project = {
  slug: string;
  name: string;
  label: string;
  role: string;
  status: string;
  /** Public websites shown with the case study facts. */
  live?: { label: string; urls: string[] };
  summary: string;
  cta: string;
  pattern: PatternKind;
  /** Card colour and whether text on it is light or dark. */
  theme: { bg: string; tone: "light" | "dark" };
  /** Screenshots in public/work, first one leads the case study. */
  screens: { src: string; alt: string; width: number; height: number }[];
  headline: string;
  sections: { title: string; body: string[] }[];
  closing?: { title: string; body: string; cta: string; engagement: "project" | "monthly" };
};

// Case studies stay factual: role and status are shown exactly as they stand today.
export const projects: Project[] = [
  {
    slug: "honestui",
    name: "HonestUI",
    label: "Open-source project",
    role: "Creator and maintainer",
    status: "Open source",
    live: { label: "Website", urls: ["https://honestui.com"] },
    summary:
      "An open-source React component library with interactive docs for installing, adapting, and theming components.",
    cta: "Explore HonestUI",
    pattern: "lines",
    theme: { bg: "#1d49c2", tone: "light" },
    screens: [
      { src: "/work/honestui-1.webp", alt: "The redesigned HonestUI homepage, with a blue hero and an interface preview beside its source code.", width: 2400, height: 1500 },
      { src: "/work/honestui-2.webp", alt: "The Get Started guide shows the install commands next to a live component preview.", width: 2400, height: 1500 },
      { src: "/work/honestui-3.webp", alt: "The Theme Studio previews components as you change design tokens.", width: 2400, height: 1500 },
      { src: "/work/honestui-4.webp", alt: "The HonestUI for Teams demo compares two versions of a bulk-edit screen with a draggable divider.", width: 2400, height: 1500 },
    ],
    headline: "Components you own, documented as a system.",
    sections: [
      {
        title: "Overview",
        body: [
          "HonestUI is an open-source React component library. A CLI adds component source directly to a project, where teams can read it, adapt it, and maintain it alongside their own code.",
        ],
      },
      {
        title: "My role",
        body: [
          "I created and maintain HonestUI. I redesigned the homepage and documentation to show how the components look in use and how developers can make them their own.",
        ],
      },
      {
        title: "Interactive documentation",
        body: [
          "The Get Started guide walks through adding a first component in an interactive terminal. Theme Studio lets developers try changes to color, type, spacing, and other tokens against live components.",
          "The Teams page uses a before-and-after demo to show how an existing product screen can be rebuilt with HonestUI and styled to match a brand.",
        ],
      },
    ],
    closing: {
      title: "Need a system your team can build on?",
      body: "Design-system work and interface improvements fit well inside Studio Monthly. Tell me about the product and where consistency breaks down.",
      cta: "Discuss ongoing work",
      engagement: "monthly",
    },
  },
  {
    slug: "swipz",
    name: "Swipz",
    label: "Co-founded product",
    role: "Co-founder · Technology lead",
    status: "Diner app in early pilot",
    live: { label: "Websites", urls: ["https://getswipz.com", "https://restaurants.getswipz.com"] },
    summary:
      "Swipz helps diners choose where to eat and gives restaurants a way to keep their websites and app listings up to date.",
    cta: "See the project",
    pattern: "radial",
    theme: { bg: "#e5e8ff", tone: "dark" },
    screens: [
      { src: "/work/swipz-site-1.webp", alt: "The Swipz diner homepage shows an interactive restaurant profile with hours, directions, and menu links.", width: 2400, height: 1500 },
      { src: "/work/swipz-site-2.webp", alt: "The illustrated How It Works section opens with the familiar problem of deciding where to eat.", width: 2400, height: 1500 },
      { src: "/work/swipz-site-3.webp", alt: "The Swipz for Restaurants homepage introduces a free website that owners can update from their phone.", width: 2400, height: 1500 },
      { src: "/work/swipz-site-4.webp", alt: "The restaurant-owner demo shows how one phone update appears on the restaurant website, in Swipz, and in search.", width: 2400, height: 1500 },
    ],
    headline: "Helping people decide where to eat.",
    sections: [
      {
        title: "Overview",
        body: [
          "Swipz helps diners browse nearby restaurants and decide where to eat. The diner app is in an early pilot centered on Kent, Ohio, and the public homepage lets visitors try discovery in the browser.",
        ],
      },
      {
        title: "My role",
        body: [
          "I co-founded Swipz and lead its technology across the diner app, the public websites, and the systems that share restaurant data between them.",
        ],
      },
      {
        title: "Swipz for Restaurants",
        body: [
          "Restaurants can publish a free website and manage menus, specials, hours, and sold-out items from a phone. The website and the Swipz app use the same restaurant data, so an owner can make an update once.",
        ],
      },
    ],
    closing: {
      title: "Building a product of your own?",
      body: "From a focused first release to the features that follow, we can agree on a useful scope to build and evaluate.",
      cta: "Discuss an application",
      engagement: "project",
    },
  },
  {
    slug: "handwork",
    name: "Handwork",
    label: "Independent product",
    role: "Creator and developer",
    status: "Publicly available",
    live: { label: "Website", urls: ["https://handwork.sh"] },
    summary:
      "An AI coding agent for the terminal and desktop, with a phone companion for following sessions and reviewing changes.",
    cta: "See the project",
    pattern: "grid",
    theme: { bg: "#1a253b", tone: "light" },
    screens: [
      { src: "/work/handwork-cli-1.webp", alt: "The redesigned Handwork homepage uses a woven blue backdrop and offers desktop downloads and the CLI install command.", width: 2400, height: 1500 },
      { src: "/work/handwork-cli-2.webp", alt: "The Handwork app showcase shows a desktop session next to its code diff, with the phone companion alongside.", width: 2400, height: 1500 },
      { src: "/work/handwork-cli-3.webp", alt: "The Handwork quick start shows how to install the CLI, connect a model provider, and choose permissions.", width: 2400, height: 1500 },
      { src: "/work/handwork-benchmarks.webp", alt: "The Handwork benchmarks page compares coding agents on completion, time, token use, and peak memory for a selected task.", width: 2400, height: 1500 },
    ],
    headline: "One coding agent across terminal, desktop, and phone.",
    sections: [
      {
        title: "Overview",
        body: [
          "Handwork connects the model you choose to a codebase. It can read and edit files, run tests, and show a diff for review. The phone companion lets you follow an active session and inspect its changes away from your desk.",
        ],
      },
      {
        title: "My role",
        body: [
          "I built Handwork’s agent runtime and terminal interface in Zig. I redesigned the site to show how a task moves from reading the code to reviewing the change, with examples from the terminal, desktop, and phone.",
        ],
      },
      {
        title: "Setup and benchmarks",
        body: [
          "The setup guide covers installation, model providers, permissions, and the first task. The benchmarks page lets readers compare individual tasks and inspect the reports and raw data, including failed attempts.",
        ],
      },
    ],
    closing: {
      title: "Need software with real depth?",
      body: "If the hard part sits beneath the interface, tell me what the system has to do. We can scope the core before deciding what to build around it.",
      cta: "Discuss an application",
      engagement: "project",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
