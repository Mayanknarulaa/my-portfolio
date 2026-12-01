export type Project = {
  title: string;
  description: string;
  techStack: string[];
  category: string;
  liveUrl: string;
  githubUrl: string;
  image: string;
};

export const projects: Project[] = [
  {
    title: "Nova Studio",
    description:
      "A modern creative agency website focused on clean layouts and engaging user experiences.",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    category: "Web Development",
    liveUrl: "#",
    githubUrl: "#",
    image: "https://placehold.co/800x500/172554/FFFFFF?text=Nova+Studio",
  },
  {
    title: "FinanceFlow",
    description:
      "A responsive financial dashboard with clear data presentation and intuitive navigation.",
    techStack: ["React", "JavaScript", "CSS"],
    category: "Dashboard",
    liveUrl: "#",
    githubUrl: "#",
    image: "https://placehold.co/800x500/164e63/FFFFFF?text=FinanceFlow",
  },
  {
    title: "Urban Living",
    description:
      "A property website designed to make browsing and discovering homes simple.",
    techStack: ["WordPress", "JavaScript", "CSS"],
    category: "CMS Development",
    liveUrl: "#",
    githubUrl: "#",
    image: "https://placehold.co/800x500/334155/FFFFFF?text=Urban+Living",
  },
];
