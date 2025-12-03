# 🗄️ Database Setup Complete - Lumière Job Portal

The database infrastructure for the Lumière Job Portal has been successfully initialized using **Prisma** with **PostgreSQL**.

## 📋 What Was Created

### 1. **Prisma Schema** (`prisma/schema.prisma`)

A comprehensive database schema with the following models:

#### Core Models
- **User** - Base authentication model with support for both SEEKER and VENDOR roles
- **SeekerProfile** - Extended profile for job seekers with skills, experience, ratings
- **VendorProfile** - Extended profile for companies with company info, industry, etc.

#### Job-Related Models
- **Job** - Job postings with details, requirements, skills, and status tracking
- **Application** - Job applications with status tracking (PENDING/ACCEPTED/REJECTED)
- **Hire** - Successful hires with contract details and rates
- **Invitation** - Vendor-initiated job invitations to seekers

#### Utility Models
- **SavedJob** - Bookmarked jobs by seekers
- **Notification** - System notifications for users

### 2. **Prisma Client Setup** (`src/lib/prisma.ts`)

- Singleton Prisma client instance
- Development-friendly with connection pooling
- Properly configured for Next.js

### 3. **Database Query Helpers** (`src/lib/db/queries.ts`)

Pre-built query functions for:
- ✅ User management (create, find by email/id)
- ✅ Job operations (create, update, delete, search with filters)
- ✅ Application management (create, update status, check existence)
- ✅ Seeker profile operations (get, update, search)
- ✅ Vendor profile operations (get, update)
- ✅ Saved jobs (toggle save, get saved jobs)
- ✅ Notifications (create, mark as read, get unread count)
- ✅ Hires (create, get by vendor/seeker)
- ✅ Invitations (create, update status, get by seeker)

### 4. **TypeScript Types** (`src/lib/db/types.ts`)

Comprehensive type exports including:
- User types with profiles
- Job types with relations
- Application types with details
- All Prisma enums

### 5. **Database Seed Script** (`prisma/seed.ts`)

Sample data generator that creates:
- 7 users (4 seekers, 3 vendors)
- 4 seeker profiles (designers, engineers, artists, managers)
- 3 vendor profiles (Linear, Vercel, Apple)
- 4 job postings
- 3 applications
- 2 saved jobs
- 1 hire
- 1 invitation
- 3 notifications

### 6. **Documentation**
- `prisma/README.md` - Comprehensive setup guide
- `DATABASE_SETUP.md` - This file

## 🚀 Quick Start Guide

### Step 1: Set Up PostgreSQL Database

#### Option A: Local PostgreSQL
```bash
# Install PostgreSQL (if not already installed)
# Ubuntu/Debian
sudo apt install postgresql

# macOS
brew install postgresql

# Create database
psql -U postgres
CREATE DATABASE lumiere_db;
\q
```

#### Option B: Cloud PostgreSQL (Recommended)
- [Neon](https://neon.tech) - Free tier available
- [Supabase](https://supabase.com) - Free tier available
- [Railway](https://railway.app) - Free tier available
- [Vercel Postgres](https://vercel.com/storage/postgres) - Paid

### Step 2: Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"

# Example for local:
# DATABASE_URL="postgresql://postgres:password@localhost:5432/lumiere_db?schema=public"

# Example for Neon:
# DATABASE_URL="postgresql://username:password@ep-cool-darkness-123456.us-east-2.aws.neon.tech/lumiere_db?sslmode=require"
```

### Step 3: Generate Prisma Client

```bash
npx prisma generate
```

This creates the Prisma Client in `node_modules/@prisma/client`.

### Step 4: Push Schema to Database

#### For Development (Quick):
```bash
npx prisma db push
```

#### For Production (With Migrations):
```bash
npx prisma migrate dev --name init
```

### Step 5: Seed the Database (Optional)

```bash
npx prisma db seed
```

This will populate your database with sample data for testing.

### Step 6: Verify Setup

Open Prisma Studio to view your data:
```bash
npx prisma studio
```

This opens a GUI at `http://localhost:5555` where you can browse and edit your database.

## 📊 Database Schema Overview

```
User (id, email, password, name, role, avatar)
├── SeekerProfile (bio, title, location, hourlyRate, skills, rating)
│   ├── Applications
│   ├── SavedJobs
│   ├── Hires
│   └── Invitations
│
└── VendorProfile (companyName, companyBio, website, logo)
    ├── Jobs
    ├── Hires
    └── Invitations

Job (title, description, location, salary, type, status)
├── Applications (status, coverLetter, proposedRate)
├── SavedBy (SavedJob)
├── Hires (rate, startDate, contractDetails)
└── Invitations (status, message)

Notification (type, title, message, isRead)
```

## 💻 Usage Examples

### In API Routes

```typescript
import { getActiveJobs, createApplication, prisma } from '@/lib/db';

// Get all active jobs
export async function GET() {
  const jobs = await getActiveJobs();
  return Response.json(jobs);
}

// Create an application
export async function POST(req: Request) {
  const data = await req.json();
  const application = await createApplication(data);
  return Response.json(application);
}
```

### In Server Components

```typescript
import { getJobById } from '@/lib/db';

export default async function JobPage({ params }: { params: { id: string } }) {
  const job = await getJobById(params.id);
  
  return (
    <div>
      <h1>{job.title}</h1>
      <p>{job.description}</p>
    </div>
  );
}
```

### Direct Prisma Usage

```typescript
import { prisma } from '@/lib/db';

// Custom query
const result = await prisma.job.findMany({
  where: {
    salary: { contains: '150k' },
    type: 'FULL_TIME',
  },
  include: {
    vendor: true,
  },
});
```

## 🎯 Next Steps

1. **Implement Authentication** - Add NextAuth.js or similar
2. **Create API Routes** - Build REST/GraphQL endpoints using the query helpers
3. **Add Validation** - Use Zod or similar for input validation
4. **Implement File Upload** - For resumes, portfolios, company logos
5. **Add Search** - Implement full-text search for jobs and talents
6. **Set Up Caching** - Add Redis for caching frequently accessed data
7. **Add Pagination** - Implement cursor-based pagination for large datasets

## 🛠️ Useful Commands

```bash
# Open Prisma Studio (Database GUI)
npx prisma studio

# Format schema file
npx prisma format

# Regenerate Prisma Client after schema changes
npx prisma generate

# Create a new migration
npx prisma migrate dev --name migration_name

# Apply migrations in production
npx prisma migrate deploy

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# View migration status
npx prisma migrate status

# Seed database with sample data
npx prisma db seed
```

## 📝 Important Notes

1. **Never commit `.env` file** - It contains sensitive database credentials
2. **Always use parameterized queries** - Prisma handles this automatically
3. **Enable connection pooling in production** - Use connection poolers like PgBouncer
4. **Monitor database performance** - Use Prisma's built-in logging
5. **Backup your database regularly** - Especially before running migrations

## 🔒 Security Considerations

- ✅ Passwords should be hashed (use bcrypt or argon2)
- ✅ Use environment variables for sensitive data
- ✅ Enable SSL/TLS for database connections in production
- ✅ Implement rate limiting on API endpoints
- ✅ Validate and sanitize all user inputs
- ✅ Use Prisma's built-in SQL injection protection

## 📚 Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [Prisma with Next.js](https://www.prisma.io/nextjs)
- [PostgreSQL Best Practices](https://wiki.postgresql.org/wiki/Don%27t_Do_This)
- [Database Design Guide](https://www.prisma.io/dataguide/)

---

✨ **Database setup is complete!** You can now start building the backend API routes and connecting them to your beautiful frontend.

