/**
 * Database Module Entry Point
 * 
 * Central export point for all database-related utilities,
 * types, and query functions for the Lumière Job Portal.
 */

// Re-export Prisma client
export { prisma, default as db } from '@/lib/prisma';

// Re-export all query functions
export * from './queries';

// Re-export all types
export * from './types';

