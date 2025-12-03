import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is not set');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Starting database seed...');

  // Clean existing data (optional - comment out if you want to preserve data)
  await prisma.notification.deleteMany();
  await prisma.savedJob.deleteMany();
  await prisma.invitation.deleteMany();
  await prisma.hire.deleteMany();
  await prisma.application.deleteMany();
  await prisma.job.deleteMany();
  await prisma.seekerProfile.deleteMany();
  await prisma.vendorProfile.deleteMany();
  await prisma.user.deleteMany();

  console.log('🗑️  Cleaned existing data');

  // ================================
  // Create Users
  // ================================

  // Seeker Users
  const seekerUser1 = await prisma.user.create({
    data: {
      email: 'alex.morgan@example.com',
      password: '$2a$10$dummyHashedPasswordForDemo123',
      name: 'Alex Morgan',
      role: 'SEEKER',
      isVerified: true,
    },
  });

  const seekerUser2 = await prisma.user.create({
    data: {
      email: 'sarah.lee@example.com',
      password: '$2a$10$dummyHashedPasswordForDemo123',
      name: 'Sarah Lee',
      role: 'SEEKER',
      isVerified: true,
    },
  });

  const seekerUser3 = await prisma.user.create({
    data: {
      email: 'james.kim@example.com',
      password: '$2a$10$dummyHashedPasswordForDemo123',
      name: 'James Kim',
      role: 'SEEKER',
      isVerified: false,
    },
  });

  const seekerUser4 = await prisma.user.create({
    data: {
      email: 'elena.rodriguez@example.com',
      password: '$2a$10$dummyHashedPasswordForDemo123',
      name: 'Elena Rodriguez',
      role: 'SEEKER',
      isVerified: true,
    },
  });

  // Vendor Users
  const vendorUser1 = await prisma.user.create({
    data: {
      email: 'hiring@linear.app',
      password: '$2a$10$dummyHashedPasswordForDemo123',
      name: 'Linear Team',
      role: 'VENDOR',
      isVerified: true,
    },
  });

  const vendorUser2 = await prisma.user.create({
    data: {
      email: 'hiring@vercel.com',
      password: '$2a$10$dummyHashedPasswordForDemo123',
      name: 'Vercel Hiring',
      role: 'VENDOR',
      isVerified: true,
    },
  });

  const vendorUser3 = await prisma.user.create({
    data: {
      email: 'recruiting@apple.com',
      password: '$2a$10$dummyHashedPasswordForDemo123',
      name: 'Apple Recruiting',
      role: 'VENDOR',
      isVerified: true,
    },
  });

  console.log('✅ Created users');

  // ================================
  // Create Seeker Profiles
  // ================================

  const seekerProfile1 = await prisma.seekerProfile.create({
    data: {
      userId: seekerUser1.id,
      bio: 'Experienced product designer with a passion for creating intuitive and beautiful user experiences. Specializes in end-to-end product design, from research to high-fidelity prototypes.',
      title: 'Senior Product Designer',
      location: 'San Francisco, CA',
      hourlyRate: '$120/hr',
      availability: 'PART_TIME',
      yearsExperience: 8,
      skills: ['Figma', 'Prototyping', 'Design Systems', 'User Research', 'UI/UX'],
      rating: 4.9,
      totalReviews: 47,
      completedJobs: 23,
    },
  });

  const seekerProfile2 = await prisma.seekerProfile.create({
    data: {
      userId: seekerUser2.id,
      bio: 'A highly skilled frontend engineer with a strong background in building scalable and performant web applications. Proficient in modern JavaScript frameworks and best practices.',
      title: 'Frontend Engineer',
      location: 'Remote (London)',
      hourlyRate: '$95/hr',
      availability: 'FULL_TIME',
      yearsExperience: 5,
      skills: ['React', 'Next.js', 'TypeScript', 'GraphQL', 'Tailwind CSS'],
      rating: 5.0,
      totalReviews: 32,
      completedJobs: 18,
    },
  });

  const seekerProfile3 = await prisma.seekerProfile.create({
    data: {
      userId: seekerUser3.id,
      bio: 'Creative 3D artist with a keen eye for detail and a passion for bringing digital worlds to life. Specializes in character modeling, environmental design, and interactive 3D experiences.',
      title: '3D Artist',
      location: 'Seoul, South Korea',
      hourlyRate: '$80/hr',
      availability: 'PROJECT_BASED',
      yearsExperience: 4,
      skills: ['Blender', 'Three.js', 'Spline', 'Animation', 'Texturing'],
      rating: 4.7,
      totalReviews: 19,
      completedJobs: 12,
    },
  });

  const seekerProfile4 = await prisma.seekerProfile.create({
    data: {
      userId: seekerUser4.id,
      bio: 'Results-driven product manager with a decade of experience leading cross-functional teams to deliver successful products. Expertise in product strategy, roadmap development, and market analysis.',
      title: 'Product Manager',
      location: 'New York, NY',
      hourlyRate: '$150/hr',
      availability: 'CONSULTING',
      yearsExperience: 10,
      skills: ['Strategy', 'Roadmapping', 'Agile', 'Market Research', 'User Stories'],
      rating: 4.8,
      totalReviews: 55,
      completedJobs: 31,
    },
  });

  console.log('✅ Created seeker profiles');

  // ================================
  // Create Vendor Profiles
  // ================================

  const vendorProfile1 = await prisma.vendorProfile.create({
    data: {
      userId: vendorUser1.id,
      companyName: 'Linear',
      companyBio: 'Linear is the issue tracking tool you\'ll enjoy using. Designed for high-performance teams, with workflows that adapt to your needs.',
      industry: 'Software',
      website: 'https://linear.app',
      location: 'Remote',
      companySize: '51-200',
      founded: '2019',
    },
  });

  const vendorProfile2 = await prisma.vendorProfile.create({
    data: {
      userId: vendorUser2.id,
      companyName: 'Vercel',
      companyBio: 'Vercel is the platform for frontend developers, providing the speed and reliability innovators need to create at the moment of inspiration.',
      industry: 'Software',
      website: 'https://vercel.com',
      location: 'Remote',
      companySize: '201-500',
      founded: '2015',
    },
  });

  const vendorProfile3 = await prisma.vendorProfile.create({
    data: {
      userId: vendorUser3.id,
      companyName: 'Apple',
      companyBio: 'Apple is a pioneer in personal technology and world-renowned for innovation, delivering extraordinary experiences through its products and services.',
      industry: 'Technology',
      website: 'https://apple.com',
      location: 'Cupertino, CA',
      companySize: '10000+',
      founded: '1976',
    },
  });

  console.log('✅ Created vendor profiles');

  // ================================
  // Create Jobs
  // ================================

  const job1 = await prisma.job.create({
    data: {
      title: 'Senior Product Designer',
      description: 'We are looking for a Senior Product Designer to join our team. You will be responsible for designing intuitive and elegant interfaces for our core product. You should have a strong portfolio demonstrating your ability to create beautiful and functional designs.',
      location: 'Remote',
      salary: '$140k - $180k',
      type: 'FULL_TIME',
      experienceLevel: 'SENIOR',
      requirements: [
        '5+ years of experience in product design',
        'Strong proficiency in Figma and prototyping tools',
        'Experience with design systems',
        'Ability to work in a fast-paced environment',
      ],
      skills: ['Figma', 'Prototyping', 'Design Systems', 'User Research'],
      status: 'ACTIVE',
      views: 1432,
      vendorId: vendorProfile1.id,
    },
  });

  const job2 = await prisma.job.create({
    data: {
      title: 'Frontend Engineer',
      description: 'Join our frontend team to build the next generation of web development tools. You will work on high-performance UI components and ensure a seamless developer experience.',
      location: 'Remote',
      salary: '$150k - $190k',
      type: 'FULL_TIME',
      experienceLevel: 'SENIOR',
      requirements: [
        '4+ years of React experience',
        'Strong TypeScript skills',
        'Experience with Next.js',
        'Performance optimization expertise',
      ],
      skills: ['React', 'Next.js', 'TypeScript', 'Performance'],
      status: 'ACTIVE',
      views: 890,
      vendorId: vendorProfile2.id,
    },
  });

  const job3 = await prisma.job.create({
    data: {
      title: 'Creative Director',
      description: 'Lead the creative vision for our marketing campaigns. We are seeking a visionary director with a proven track record in luxury branding and high-end consumer electronics.',
      location: 'Cupertino, CA',
      salary: '$200k+',
      type: 'FULL_TIME',
      experienceLevel: 'LEAD',
      requirements: [
        '10+ years in creative leadership',
        'Luxury brand experience',
        'Portfolio of award-winning campaigns',
        'Team management experience',
      ],
      skills: ['Creative Direction', 'Branding', 'Marketing', 'Leadership'],
      status: 'ACTIVE',
      views: 2100,
      vendorId: vendorProfile3.id,
    },
  });

  const job4 = await prisma.job.create({
    data: {
      title: 'Brand Designer',
      description: 'Evolve the Airbnb brand across digital and physical touchpoints. We are looking for a storyteller who can translate our values into compelling visual narratives.',
      location: 'Remote',
      salary: '$130k - $160k',
      type: 'FULL_TIME',
      experienceLevel: 'MID_LEVEL',
      requirements: [
        '3+ years of brand design experience',
        'Strong typography and layout skills',
        'Experience with brand guidelines',
        'Portfolio showcasing brand work',
      ],
      skills: ['Brand Design', 'Typography', 'Illustration', 'Motion'],
      status: 'ACTIVE',
      views: 654,
      vendorId: vendorProfile1.id,
    },
  });

  console.log('✅ Created jobs');

  // ================================
  // Create Applications
  // ================================

  await prisma.application.create({
    data: {
      jobId: job1.id,
      seekerId: seekerProfile1.id,
      status: 'PENDING',
      coverLetter: 'I am very interested in this position and believe my 8 years of experience in product design would be a great fit for Linear.',
      proposedRate: '$120/hr',
    },
  });

  await prisma.application.create({
    data: {
      jobId: job1.id,
      seekerId: seekerProfile2.id,
      status: 'PENDING',
      coverLetter: 'While my background is in frontend engineering, I have a strong passion for design and have worked closely with design teams throughout my career.',
      proposedRate: '$110/hr',
    },
  });

  await prisma.application.create({
    data: {
      jobId: job2.id,
      seekerId: seekerProfile2.id,
      status: 'ACCEPTED',
      coverLetter: 'I have been following Vercel for years and would love to contribute to building the best developer experience.',
      expectedSalary: '$160k',
    },
  });

  console.log('✅ Created applications');

  // ================================
  // Create Saved Jobs
  // ================================

  await prisma.savedJob.create({
    data: {
      jobId: job3.id,
      seekerId: seekerProfile1.id,
    },
  });

  await prisma.savedJob.create({
    data: {
      jobId: job4.id,
      seekerId: seekerProfile1.id,
    },
  });

  console.log('✅ Created saved jobs');

  // ================================
  // Create Hires
  // ================================

  await prisma.hire.create({
    data: {
      jobId: job2.id,
      seekerId: seekerProfile2.id,
      vendorId: vendorProfile2.id,
      rate: '$160k annually',
      startDate: new Date('2024-11-28'),
      isActive: true,
    },
  });

  console.log('✅ Created hires');

  // ================================
  // Create Invitations
  // ================================

  await prisma.invitation.create({
    data: {
      jobId: job1.id,
      seekerId: seekerProfile4.id,
      vendorId: vendorProfile1.id,
      status: 'PENDING',
      message: 'We came across your profile and think you would be a great fit for this role. Would you be interested in discussing further?',
    },
  });

  console.log('✅ Created invitations');

  // ================================
  // Create Notifications
  // ================================

  await prisma.notification.create({
    data: {
      userId: seekerUser1.id,
      type: 'INVITATION_RECEIVED',
      title: 'New Job Invitation',
      message: 'Linear has invited you to apply for Senior Product Designer',
      link: '/seeker/jobs/1',
      isRead: false,
    },
  });

  await prisma.notification.create({
    data: {
      userId: seekerUser2.id,
      type: 'APPLICATION_ACCEPTED',
      title: 'Application Accepted!',
      message: 'Congratulations! Vercel has accepted your application for Frontend Engineer',
      link: '/seeker/applications',
      isRead: false,
    },
  });

  await prisma.notification.create({
    data: {
      userId: vendorUser1.id,
      type: 'APPLICATION_RECEIVED',
      title: 'New Application',
      message: 'Alex Morgan applied for Senior Product Designer',
      link: '/vendor/jobs/1',
      isRead: false,
    },
  });

  console.log('✅ Created notifications');

  console.log('');
  console.log('🎉 Database seeding completed successfully!');
  console.log('');
  console.log('📊 Summary:');
  console.log(`   - Users: ${await prisma.user.count()}`);
  console.log(`   - Seeker Profiles: ${await prisma.seekerProfile.count()}`);
  console.log(`   - Vendor Profiles: ${await prisma.vendorProfile.count()}`);
  console.log(`   - Jobs: ${await prisma.job.count()}`);
  console.log(`   - Applications: ${await prisma.application.count()}`);
  console.log(`   - Saved Jobs: ${await prisma.savedJob.count()}`);
  console.log(`   - Hires: ${await prisma.hire.count()}`);
  console.log(`   - Invitations: ${await prisma.invitation.count()}`);
  console.log(`   - Notifications: ${await prisma.notification.count()}`);
  console.log('');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

