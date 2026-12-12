// Runs before every test file. Adds extra matchers like toBeInTheDocument().
import '@testing-library/jest-dom';

// Fake Sanity settings so tests never talk to the real project
process.env.NEXT_PUBLIC_SANITY_DATASET = 'test';
process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = 'test';
process.env.NEXT_PUBLIC_SANITY_API_VERSION = '2023-01-01';
