import { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { solutions } from "@/data/solutions";
import { publications } from "@/data/research";
import { articles } from "@/data/articles";

const baseUrl = "https://animephiliac.dev";

const staticRoutes = [
  { path: "", priority: 1 },
  { path: "/projects", priority: 0.9 },
  { path: "/solutions", priority: 0.9 },
  { path: "/research", priority: 0.8 },
  { path: "/articles", priority: 0.7 },
  { path: "/simulations", priority: 0.7 },
  { path: "/about", priority: 0.8 },
  { path: "/team", priority: 0.7 },
  { path: "/cv", priority: 0.8 },
  { path: "/contact", priority: 0.9 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticUrls = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route.priority,
  }));

  const projectUrls = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: project.publishedAt ? new Date(project.publishedAt) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const solutionUrls = solutions.map((solution) => ({
    url: `${baseUrl}/solutions/${solution.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const researchUrls = publications.map((paper) => ({
    url: `${baseUrl}/research/${paper.slug}`,
    lastModified: new Date(paper.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const articleUrls = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticUrls, ...projectUrls, ...solutionUrls, ...researchUrls, ...articleUrls];
}