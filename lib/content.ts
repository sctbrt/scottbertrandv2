/**
 * Content Utilities
 *
 * Functions for loading and processing MDX content.
 */

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { SystemFrontmatter, type System, type SystemFilters } from "@/types/system";

const SYSTEMS_PATH = path.join(process.cwd(), "content", "systems");

/**
 * Get all system slugs for static generation
 */
export function getSystemSlugs(): string[] {
  if (!fs.existsSync(SYSTEMS_PATH)) {
    return [];
  }

  return fs
    .readdirSync(SYSTEMS_PATH)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

/**
 * Get a single system by slug
 */
export function getSystemBySlug(slug: string): System | null {
  const filePath = path.join(SYSTEMS_PATH, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  const parsed = SystemFrontmatter.safeParse(data);

  if (!parsed.success) {
    console.error(`Invalid frontmatter in ${slug}.mdx:`, parsed.error.errors);
    return null;
  }

  return {
    ...parsed.data,
    content,
    readingTime: calculateReadingTime(content),
  };
}

/**
 * Get all systems with optional filtering
 */
export function getAllSystems(filters?: SystemFilters): System[] {
  const slugs = getSystemSlugs();
  const systems: System[] = [];

  for (const slug of slugs) {
    const system = getSystemBySlug(slug);
    if (system) {
      systems.push(system);
    }
  }

  let filtered = systems;

  if (filters) {
    if (filters.category) {
      filtered = filtered.filter(
        (s) => s.category.toLowerCase() === filters.category!.toLowerCase()
      );
    }
    if (filters.industry) {
      filtered = filtered.filter((s) =>
        s.industries.some(
          (i) => i.toLowerCase() === filters.industry!.toLowerCase()
        )
      );
    }
    if (filters.capability) {
      filtered = filtered.filter((s) =>
        s.capabilities.some(
          (c) => c.toLowerCase() === filters.capability!.toLowerCase()
        )
      );
    }
    if (filters.status) {
      filtered = filtered.filter((s) => s.status === filters.status);
    }
    if (filters.featured !== undefined) {
      filtered = filtered.filter((s) => s.featured === filters.featured);
    }
  }

  // Sort by date descending (newest first)
  return filtered.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

/**
 * Get featured systems
 */
export function getFeaturedSystems(limit?: number): System[] {
  const systems = getAllSystems({ featured: true });
  return limit ? systems.slice(0, limit) : systems;
}

/**
 * Get unique categories from all systems
 */
export function getSystemCategories(): string[] {
  const systems = getAllSystems();
  const categories = new Set(systems.map((s) => s.category));
  return Array.from(categories).sort();
}

/**
 * Get unique industries from all systems
 */
export function getSystemIndustries(): string[] {
  const systems = getAllSystems();
  const industries = new Set(systems.flatMap((s) => s.industries));
  return Array.from(industries).sort();
}

/**
 * Get unique capabilities from all systems
 */
export function getSystemCapabilities(): string[] {
  const systems = getAllSystems();
  const capabilities = new Set(systems.flatMap((s) => s.capabilities));
  return Array.from(capabilities).sort();
}

/**
 * Calculate reading time in minutes
 */
function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}
