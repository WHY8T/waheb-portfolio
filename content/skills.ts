import { siHtml5, siCss, siJavascript, siTypescript, siReact, siNextdotjs, siPython, siGit, siGithub, siVercel } from "simple-icons";

// EDIT THE LEVELS (0-100) to match how well you really know each tool.
// The numbers below are placeholders: only the tools are taken from your GitHub repos.
const light = "EDEDEA"; // dark brand colors (Next.js, Vercel, GitHub) are shown light on the dark page
const pick = (i: { title: string; path: string; hex: string }, level: number, hex?: string) =>
  ({ name: i.title, path: i.path, hex: hex ?? i.hex, level });

export const skillGroups = [
  { title: "Frontend", items: [
    pick(siHtml5, 95), pick(siCss, 92), pick(siJavascript, 90),
    pick(siTypescript, 82), pick(siReact, 85), pick(siNextdotjs, 85, light),
  ]},
  { title: "Language and tools", items: [pick(siPython, 80), pick(siGit, 82), pick(siGithub, 88, light), pick(siVercel, 85, light)] },
];
