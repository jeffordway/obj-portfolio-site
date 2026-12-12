import React from "react";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import { Text } from "./Text";
import { cn } from "@/lib/utils";

/**
 * Turns a project write-up (Markdown text) into styled page elements.
 * Runs on the server at build time, so it adds no JavaScript to the page.
 *
 * Markdown cheat sheet for project files:
 *   ## Heading        a section heading
 *   **bold text**     bold
 *   - item            a bullet list
 *   [text](https://…) a link
 */

const linkClass =
  "text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:decoration-primary";

const components: Components = {
  // The page title is the only h1, so headings in the write-up start at h2
  h2: ({ children }) => (
    <Text as="h2" variant="title" className="mb-4 mt-8 first:mt-0">
      {children}
    </Text>
  ),
  h3: ({ children }) => (
    <Text as="h3" variant="heading" className="mb-4 mt-8 first:mt-0">
      {children}
    </Text>
  ),
  p: ({ children }) => (
    <Text variant="body" className="mb-4">
      {children}
    </Text>
  ),
  ul: ({ children }) => <ul className="my-4 ml-6 list-disc [&>li]:mt-2">{children}</ul>,
  ol: ({ children }) => <ol className="my-4 ml-6 list-decimal [&>li]:mt-2">{children}</ol>,
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="mt-6 mb-6 border-l-2 border-primary pl-6 italic text-muted-foreground">
      {children}
    </blockquote>
  ),
  a: ({ href, children }) => {
    if (!href) return <span>{children}</span>;
    // Links inside the site stay in the same tab, outside links open a new one
    if (href.startsWith("/") || href.startsWith("#")) {
      return (
        <Link href={href} className={linkClass}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {children}
      </a>
    );
  },
};

export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("max-w-none", className)}>
      <ReactMarkdown components={components}>{children}</ReactMarkdown>
    </div>
  );
}
