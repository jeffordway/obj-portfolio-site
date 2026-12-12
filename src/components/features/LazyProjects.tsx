'use client';

import { useState, useEffect } from 'react';
import { AutoGrid } from '@/components/ui/grid/AutoGrid';
import { Card } from '@/components/ui/card/Card';
import { Tag } from '@/components/ui/tag/Tag';
import { Icon } from '@/components/ui/icon/Icon';
import { Text } from '@/components/ui/typography/Text';
import type { Project } from '@/lib/content';

export function LazyProjects({ projects }: { projects: Project[] }) {
  const [visibleCount, setVisibleCount] = useState(6);
  
  // Load more projects when user scrolls to the bottom
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
        // Load 6 more projects when user is near the bottom
        setVisibleCount(prev => Math.min(prev + 6, projects.length));
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [projects.length]);
  
  // Only show the first 'visibleCount' projects
  const visibleProjects = projects.slice(0, visibleCount);
  
  return (
    <AutoGrid gap={8}>
      {visibleProjects.length > 0 ? (
        visibleProjects.map((project) => (
          // Title and summary sit under each card so they show without hovering (phones can't hover)
          <div key={project.slug} className="flex flex-col gap-3">
            <Card
              title={project.title}
              description={project.headline || ''}
              // Next.js resizes this for each screen, so the full photo is never sent
              imageUrl={project.hero.src}
              imageAlt={project.hero.alt}
              href={`/projects/${project.slug}`}
              tags={project.categories.map((category) => (
                <Tag
                  key={category.slug}
                  label={category.title}
                  icon={<Icon name={category.slug} size="sm" />}
                  tooltipContent={category.description}
                />
              ))}
              className="aspect-square w-full"
            />
            <div>
              <Text variant="heading">{project.title}</Text>
              {project.headline && (
                <Text variant="body-sm" className="text-foreground/60">
                  {project.headline}
                </Text>
              )}
            </div>
          </div>
        ))
      ) : (
        <Text variant="body" className="col-span-full text-center italic">
          No projects found. Check back soon for updates!
        </Text>
      )}
    </AutoGrid>
  );
}
