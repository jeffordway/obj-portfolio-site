import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/lib/content";
import { HeroBackground } from "@/components/layouts/HeroBackground";
import { HeroContent } from "@/components/layouts/HeroContent";
import { Section } from "@/components/layouts/Section";
import { OneColumnGrid } from "@/components/ui/grid/OneColumnGrid";
import { TwoColumnGrid } from "@/components/ui/grid/TwoColumnGrid";
import { Text } from "@/components/ui/typography/Text";
import { Content } from "@/components/layouts/Content";
import { Button } from "@/components/ui/button/Button";
import { ExternalLink } from "@/components/ui/links/ExternalLink";
import { RiGithubFill, RiExternalLinkLine } from "@remixicon/react";
import { Card } from "@/components/ui/card/Card";
import { SkillsDisplay } from "@/components/features/SkillsDisplay";
import { Markdown } from "@/components/ui/typography/Markdown";
import { siteConfig } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

// Build one page per file in content/projects when the site is built.
// Any other /projects/... address is a 404.
export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}
export const dynamicParams = false;

// --- Title, description and link preview for each project ---

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return {
    // The layout adds " | Jeff Ordway" after this
    title: project.title,
    description: project.headline ?? siteConfig.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: project.title,
      description: project.headline ?? siteConfig.description,
      type: "article",
      url: `/projects/${slug}`,
      // The project's hero photo becomes its link preview picture
      images: [{ url: project.hero.src, width: project.hero.width, height: project.hero.height, alt: project.hero.alt }],
    },
  };
}

// --- Page ---

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      {/* Hero Section */}
      <div className="relative">
        <HeroBackground imageSrc={project.hero.src} imageAlt={project.hero.alt} />
        <HeroContent className="flex flex-col items-center justify-center text-center">
          <Section maxWidth="container">
            <OneColumnGrid gap={4} alignItems="center" justifyContent="center">
              <Text variant="title">{project.title}</Text>
              <Text variant="subtitle" align="center">
                {project.headline}
              </Text>

              {/* Project Links */}
              <div className="flex flex-wrap justify-center gap-4 mt-2">
                {project.prototype && (
                  <ExternalLink
                    href={project.prototype.url}
                    ariaLabel={project.prototype.label}
                    className="inline-block"
                  >
                    <Button variant="primary" size="lg" iconLeft={<RiExternalLinkLine />}>
                      {project.prototype.label}
                    </Button>
                  </ExternalLink>
                )}
                {project.github && (
                  <ExternalLink
                    href={project.github}
                    ariaLabel="View project on GitHub"
                    className="inline-block"
                  >
                    <Button variant="outline" size="lg" iconLeft={<RiGithubFill />}>
                      View on GitHub
                    </Button>
                  </ExternalLink>
                )}
              </div>
            </OneColumnGrid>
          </Section>
        </HeroContent>
      </div>

      {/* Main Content Area */}
      <Content>
        <Section maxWidth="container">
          <TwoColumnGrid firstColSpan={3} gap={8}>
            {/* Left Column: Skills */}
            {/* Skills stay pinned while you scroll, but only on wider screens where
                they sit beside the text. On phones they stack above it, so pinning
                them would let the text slide over them. */}
            <div className="md:sticky md:top-24 h-fit">
              <OneColumnGrid gap={4}>
                <Text as="h2" variant="title">Technical Skills</Text>
                {project.skills.length > 0 ? (
                  <SkillsDisplay skills={project.skills} />
                ) : (
                  <Text>No specific skills listed for this project.</Text>
                )}
              </OneColumnGrid>
            </div>

            {/* Right Column: Content and Images */}
            <OneColumnGrid gap={8}>
              {project.body ? (
                <Markdown>{project.body}</Markdown>
              ) : (
                <Text>No detailed content available for this project.</Text>
              )}

              {/* Large images, one per row */}
              {project.images.length > 0 && (
                <OneColumnGrid gap={4}>
                  {project.images.map((image) => (
                    <Card
                      key={image.src}
                      imageUrl={image.src}
                      imageAlt={image.alt}
                      title={image.title}
                      description={image.caption}
                      sizes="(max-width: 768px) 100vw, 80vw"
                      className="w-full aspect-video"
                      hoverEffect={true}
                    />
                  ))}
                </OneColumnGrid>
              )}

              {/* Gallery, two per row on wider screens */}
              {project.gallery.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {project.gallery.map((image) => (
                    <Card
                      key={image.src}
                      imageUrl={image.src}
                      imageAlt={image.alt}
                      title={image.title}
                      description={image.caption}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="w-full aspect-square"
                      hoverEffect={true}
                    />
                  ))}
                </div>
              )}
            </OneColumnGrid>
          </TwoColumnGrid>
        </Section>
      </Content>
    </>
  );
}
