/** @jest-environment node */
// Checks every project file in content/projects, so a typo or a missing
// image is caught by `pnpm test` (and CI) instead of on the live site.
import fs from 'node:fs';
import path from 'node:path';

// "server-only" stops this code from running in the browser. Tests aren't a browser.
jest.mock('server-only', () => ({}));

import { getProjects, getProjectBySlug, getSkills } from '@/lib/content';
import { categories, skills } from '@/content/skills';

const publicFile = (src: string) => path.join(process.cwd(), 'public', src);

describe('content', () => {
  const projects = getProjects();

  it('loads every project file', () => {
    const files = fs.readdirSync(path.join(process.cwd(), 'content', 'projects')).filter((f) => f.endsWith('.md'));
    expect(projects).toHaveLength(files.length);
    expect(projects.length).toBeGreaterThan(0);
  });

  it('sorts projects newest first', () => {
    const dates = projects.map((p) => p.date ?? '');
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it.each(projects.map((p) => [p.slug, p] as const))('%s: every image file exists and has alt text', (_slug, project) => {
    for (const image of [project.hero, ...project.images, ...project.gallery]) {
      expect(fs.existsSync(publicFile(image.src))).toBe(true);
      expect(image.alt.trim()).not.toBe('');
    }
  });

  it('gives each project the categories of its skills', () => {
    for (const project of projects) {
      const expected = new Set(project.skills.map((s) => s.category.slug));
      expect(new Set(project.categories.map((c) => c.slug))).toEqual(expected);
    }
  });

  it('finds a project by slug, and returns null for an unknown one', () => {
    expect(getProjectBySlug(projects[0].slug)?.title).toBe(projects[0].title);
    expect(getProjectBySlug('not-a-real-project')).toBeNull();
  });

  it('has unique skill and category slugs, and every skill has a real category', () => {
    expect(new Set(skills.map((s) => s.slug)).size).toBe(skills.length);
    expect(new Set(categories.map((c) => c.slug)).size).toBe(categories.length);
    expect(getSkills()).toHaveLength(skills.length);
  });
});
