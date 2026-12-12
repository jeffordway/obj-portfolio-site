/**
 * Loads the site's content from files in the repo.
 *
 * - Projects live in `content/projects/<slug>.md`. Each file starts with a
 *   settings block (between the `---` lines, written in YAML) followed by the
 *   write-up in Markdown.
 * - Skills and categories live in `src/content/skills.ts`.
 * - Project images live in `public/images/projects/<slug>/`.
 *
 * Everything is read when the site is built, so pages are plain static files.
 * If a project file has a mistake (missing title, unknown skill...), the build
 * stops with a message saying which file and what's wrong.
 */
import "server-only";
import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { categories, skills, type Category, type Skill } from "@/content/skills";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

// --- What a project file's settings block must look like ---

const imageSchema = z.object({
  /** Path under /public, like /images/projects/my-project/hero.jpg */
  src: z.string().startsWith("/"),
  /** Describes the picture for screen readers and search engines */
  alt: z.string().min(1, "Every image needs alt text"),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  title: z.string().optional(),
  caption: z.string().optional(),
});

const frontmatterSchema = z.object({
  title: z.string().min(1),
  headline: z.string().min(1),
  /** When the project happened, like 2023-06-15 */
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD").optional(),
  hero: imageSchema,
  /** Skill slugs from src/content/skills.ts */
  skills: z.array(z.string()).default([]),
  /** Link to the code on GitHub (shows a button) */
  github: z.string().url().optional(),
  /** Link to a live demo or prototype (shows a button) */
  prototype: z.object({ url: z.string().url(), label: z.string().default("View Prototype") }).optional(),
  /** Large images shown one per row under the write-up */
  images: z.array(imageSchema).default([]),
  /** Smaller images shown two per row at the bottom */
  gallery: z.array(imageSchema).default([]),
});

// --- Types the pages use ---

export type ProjectImage = z.infer<typeof imageSchema>;
export type { Category };

/** A skill with its full category attached (instead of just the category slug) */
export interface ResolvedSkill extends Omit<Skill, "category"> {
  category: Category;
}

export interface Project extends Omit<z.infer<typeof frontmatterSchema>, "skills"> {
  slug: string;
  skills: ResolvedSkill[];
  /** The categories of this project's skills, for the tags on project cards */
  categories: Category[];
  /** The write-up, in Markdown */
  body: string;
}

// --- Helpers ---

const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));
const skillBySlug = new Map(skills.map((s) => [s.slug, s]));

function resolveSkill(skill: Skill): ResolvedSkill {
  const category = categoryBySlug.get(skill.category);
  if (!category) {
    throw new Error(`Skill "${skill.slug}" uses unknown category "${skill.category}" (src/content/skills.ts)`);
  }
  return { ...skill, category };
}

/** Splits a file into its YAML settings block and the Markdown after it */
function splitFrontmatter(raw: string, file: string): { data: unknown; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file} must start with a --- settings block ---`);
  return { data: parseYaml(match[1]), body: match[2].trim() };
}

function loadProject(fileName: string): Project {
  const file = path.join("content", "projects", fileName);
  const { data, body } = splitFrontmatter(fs.readFileSync(path.join(PROJECTS_DIR, fileName), "utf8"), file);

  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(`${file} has a problem:\n${z.prettifyError(parsed.error)}`);
  }

  const projectSkills = parsed.data.skills.map((slug) => {
    const skill = skillBySlug.get(slug);
    if (!skill) throw new Error(`${file} lists unknown skill "${slug}". Add it to src/content/skills.ts first.`);
    return resolveSkill(skill);
  });

  // Each category once, A to Z
  const projectCategories = [...new Map(projectSkills.map((s) => [s.category.slug, s.category])).values()]
    .sort((a, b) => a.title.localeCompare(b.title));

  return {
    ...parsed.data,
    slug: fileName.replace(/\.md$/, ""),
    skills: projectSkills.sort((a, b) => a.title.localeCompare(b.title)),
    categories: projectCategories,
    body,
  };
}

// --- What the pages call ---

/** All projects, newest first */
export function getProjects(): Project[] {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((name) => name.endsWith(".md"))
    .map(loadProject)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

/** One project by its slug (the file name without .md), or null */
export function getProjectBySlug(slug: string): Project | null {
  return getProjects().find((p) => p.slug === slug) ?? null;
}

/** Every skill with its category, for the About page */
export function getSkills(): ResolvedSkill[] {
  return skills.map(resolveSkill);
}
