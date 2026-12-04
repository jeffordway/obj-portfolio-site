/**
 * Environment variables for Sanity configuration
 * 
 * For Next.js frontend: Uses NEXT_PUBLIC_ prefixed variables
 * For Sanity Studio: Uses SANITY_STUDIO_ prefixed variables
 */

// For Next.js frontend
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-04-01'

// The project ID and dataset are public (they ship to every browser), so they
// default to the live ones, the same as sanity.cli.ts. Builds then work without
// a .env file, for example in Claude's cloud threads.
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'hcajm3fl'

/**
 * Controls CDN caching for Sanity content
 * - In development: Always false to get the latest content
 * - In production: True for better performance with CDN caching
 */
export const useCdn = process.env.NODE_ENV === 'production'

