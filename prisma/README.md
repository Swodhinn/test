# Lumière Database Setup

This document explains how to set up and use the Prisma database for the Lumière Job Portal.

## Prerequisites

- PostgreSQL installed locally or access to a PostgreSQL database
- Node.js and npm installed

## Quick Start

### 1. Configure Database Connection

Create a `.env` file in the root directory (if it doesn't exist) and add your PostgreSQL connection string:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

**Example:**
```env
DATABASE_URL="postgresql://postgres:mypassword@localhost:5432/lumiere_db?schema=public"
```

### 2. Create the Database

If you haven't created the database yet, you can do so using PostgreSQL:

```bash
# Connect to PostgreSQL
psql -U postgres

# Create the database
CREATE DATABASE lumiere_db;

# Exit psql
\q
```

### 3. Run Migrations

Generate and apply the Prisma schema to your database:

```bash
# Generate Prisma Client
npx prisma generate

# Create and apply migrations
npx prisma migrate dev --name init

# Or push the schema directly (for development)
npx prisma db push
```

### 4. Seed the Database (Optional)

You can create a seed script to populate the database with initial data:

```bash
npx prisma db seed
```

## Database Schema Overview

### Core Models

1. **User** - Base authentication and user information
   - Fields: id, email, password, name, role (SEEKER/VENDOR), avatar
   - Relations: seekerProfile, vendorProfile, notifications

2. **SeekerProfile** - Extended profile for job seekers
   - Fields: bio, title, location, hourlyRate, skills, rating
   - Relations: applications, savedJobs, hires, invitations

3. **VendorProfile** - Extended profile for companies/employers
   - Fields: companyName, companyBio, website, logo, industry
   - Relations: jobs, hires, invitations

4. **Job** - Job postings
   - Fields: title, description, location, salary, type, status
   - Relations: vendor, applications, savedBy, hires, invitations

5. **Application** - Job applications from seekers
   - Fields: status (PENDING/ACCEPTED/REJECTED), coverLetter
   - Relations: job, seeker

6. **Hire** - Hired relationships
   - Fields: rate, startDate, endDate, contractDetails
   - Relations: job, seeker, vendor

7. **Invitation** - Job invitations from vendors to seekers
   - Fields: status, message
   - Relations: job, seeker, vendor

8. **SavedJob** - Bookmarked jobs by seekers
   - Relations: job, seeker

9. **Notification** - User notifications
   - Fields: type, title, message, isRead
   - Relations: user

## Useful Commands

```bash
# Open Prisma Studio (GUI for database)
npx prisma studio

# Format the schema file
npx prisma format

# Generate Prisma Client after schema changes
npx prisma generate

# Reset the database (WARNING: deletes all data)
npx prisma migrate reset

# View migration status
npx prisma migrate status

# Deploy migrations to production
npx prisma migrate deploy
```

## Usage in Code

Import and use the Prisma client:

```typescript
import { prisma } from '@/lib/prisma';

// Example: Get all active jobs
const jobs = await prisma.job.findMany({
  where: { status: 'ACTIVE' },
  include: { vendor: true },
});

// Example: Create a new user
const user = await prisma.user.create({
  data: {
    email: 'user@example.com',
    password: 'hashedPassword',
    name: 'John Doe',
    role: 'SEEKER',
  },
});
```

## Production Deployment

1. Set the `DATABASE_URL` environment variable in your hosting platform
2. Run migrations: `npx prisma migrate deploy`
3. Generate the Prisma Client: `npx prisma generate`

## Troubleshooting

### "Can't reach database server"
- Verify PostgreSQL is running
- Check DATABASE_URL is correct
- Ensure database exists

### "Table doesn't exist"
- Run `npx prisma db push` or `npx prisma migrate dev`

### "Prisma Client not found"
- Run `npx prisma generate`

## Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [Prisma with Next.js](https://www.prisma.io/nextjs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

