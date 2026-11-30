export interface Article {
  id: number;
  title: string;
  description: string;
  cover_image: string;
  url: string;
  page_views_count: number;
  public_reactions_count: number;
  comments_count: number;
}

export interface Project {
  title: string;
  description: string;
  logo: string;
  /** Repository, paper, or other external source. Omit when no public source URL exists. */
  link?: string;
  demo?: string;
  slug: string;
  tags?: string[];
  caseStudy?: string;
  /** Short, factual measurements shown as supporting detail, not headline claims. */
  metrics?: string[];
}

export interface Repo {
  id: number;
  name: string;
  description: string;
  language: string;
  watchers: number;
  forks: number;
  stargazers_count: number;
  html_url: string;
  homepage: string;
}

export interface User {
  login: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
}
