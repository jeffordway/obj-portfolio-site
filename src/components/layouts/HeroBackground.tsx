import React from "react";
import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";
import { MeshBackground } from "@/components/ui/background/MeshBackground";
import { GridBackground } from "@/components/ui/background/GridBackground";
import { BackgroundMotionToggle } from "@/components/ui/background/BackgroundMotionToggle";

/**
 * Props for the HeroBackground component
 */
interface HeroBackgroundProps {
  /** Coded animation to use as the background (no video or image needed) */
  animation?: "mesh" | "grid";
  /** Path or URL of a background video file */
  videoSrc?: string;
  /** Still image shown while the video loads */
  videoPoster?: string;
  /** Image: a path under /public (like "/images/x.jpg") or an imported image */
  imageSrc?: string | StaticImageData;
  /** Alt text for the image (accessibility) */
  imageAlt?: string;
  /** Additional classes for the container */
  className?: string;
  /** Additional classes for the overlay */
  overlayClassName?: string;
}

export function HeroBackground({
  animation,
  videoSrc,
  videoPoster,
  imageSrc,
  imageAlt = "Background image",
  className,
  overlayClassName,
}: HeroBackgroundProps) {
  // An imported image comes with a tiny blurred preview; a /public path doesn't
  const finalSrc = imageSrc;
  const finalBlurUrl =
    imageSrc && typeof imageSrc === "object" ? imageSrc.blurDataURL : undefined;

  // Only render image if there's no video and we have a valid image source
  const shouldRenderImage = !animation && !videoSrc && finalSrc;

  // Anything that moves gets a pause button
  const hasMotion = !!animation || !!videoSrc;

  return (
    <>
    <div
      className={cn(
        "fixed inset-0 min-h-screen overflow-hidden z-10",
        className
      )}
      data-has-animation={!!animation}
      data-has-video={!animation && !!videoSrc}
      data-has-image={!!finalSrc}
    >
      {/* Coded animation background */}
      {animation && (
        <div className="fixed inset-0 h-screen w-full bg-background">
          {animation === "grid" ? <GridBackground /> : <MeshBackground />}
        </div>
      )}

      {/* Video Background */}
      {!animation && videoSrc && (
        <video
          src={videoSrc}
          poster={videoPoster}
          data-background-video
          className="w-full h-screen"
          style={{
            position: "fixed",
            inset: "0px",
            objectFit: "cover",
          }}
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          preload="metadata"
        />
      )}
      {/* Image Background */}
      {shouldRenderImage && finalSrc && (
        <div className="fixed inset-0 w-full h-screen">
          <Image
            src={finalSrc}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            quality={80}
            placeholder={finalBlurUrl ? "blur" : "empty"}
            blurDataURL={finalBlurUrl}
            style={{
              objectFit: "cover",
            }}
            // The 'priority' attribute is the Next.js recommended way to prioritize LCP images
            // It preloads the image resource, sets fetchpriority='high', and disables lazy loading
          />
        </div>
      )}

      {/* Overlay with customizable opacity (the coded animations are already subtle, so they get none) */}
      {!animation && (
        <div
          className={cn(
            "absolute inset-0 bg-background/80 dark:bg-background/60",
            overlayClassName
          )}
          aria-hidden="true"
          style={{ pointerEvents: "none" }}
        />
      )}
    </div>
    {/* Sits outside the background layer so it stays clickable above the hero text */}
    {hasMotion && <BackgroundMotionToggle />}
    </>
  );
}

HeroBackground.displayName = "HeroBackground";
