/**
 * Database Query Helpers for Lumière Job Portal
 * 
 * This file contains reusable database query functions
 * to maintain consistency and reduce code duplication.
 */

import { prisma } from '@/lib/prisma';
import type { 
  JobType, 
  ExperienceLevel, 
  JobStatus, 
  ApplicationStatus,
  UserRole,
  AvailabilityType
} from '@prisma/client';

// ================================
// USER QUERIES
// ================================

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    include: {
      seekerProfile: true,
      vendorProfile: true,
    },
  });
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: {
      seekerProfile: true,
      vendorProfile: true,
    },
  });
}

export async function createUser(data: {
  email: string;
  password: string;
  name: string;
  role: UserRole;
}) {
  return prisma.user.create({
    data,
  });
}

// ================================
// JOB QUERIES
// ================================

export async function getActiveJobs(filters?: {
  type?: JobType;
  location?: string;
  experienceLevel?: ExperienceLevel;
  searchQuery?: string;
}) {
  return prisma.job.findMany({
    where: {
      status: 'ACTIVE',
      ...(filters?.type && { type: filters.type }),
      ...(filters?.location && { 
        location: { contains: filters.location, mode: 'insensitive' } 
      }),
      ...(filters?.experienceLevel && { experienceLevel: filters.experienceLevel }),
      ...(filters?.searchQuery && {
        OR: [
          { title: { contains: filters.searchQuery, mode: 'insensitive' } },
          { description: { contains: filters.searchQuery, mode: 'insensitive' } },
        ],
      }),
    },
    include: {
      vendor: {
        include: {
          user: {
            select: {
              name: true,
              avatar: true,
            },
          },
        },
      },
      _count: {
        select: {
          applications: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

export async function getJobById(id: string) {
  return prisma.job.findUnique({
    where: { id },
    include: {
      vendor: {
        include: {
          user: {
            select: {
              name: true,
              email: true,
              avatar: true,
            },
          },
        },
      },
      applications: {
        include: {
          seeker: {
            include: {
              user: {
                select: {
                  name: true,
                  email: true,
                  avatar: true,
                },
              },
            },
          },
        },
      },
      _count: {
        select: {
          applications: true,
          savedBy: true,
        },
      },
    },
  });
}

export async function createJob(data: {
  title: string;
  description: string;
  location: string;
  salary?: string;
  type: JobType;
  experienceLevel?: ExperienceLevel;
  requirements?: string[];
  skills?: string[];
  vendorId: string;
}) {
  return prisma.job.create({
    data,
  });
}

export async function updateJob(id: string, data: Partial<{
  title: string;
  description: string;
  location: string;
  salary: string;
  type: JobType;
  experienceLevel: ExperienceLevel;
  requirements: string[];
  skills: string[];
  status: JobStatus;
}>) {
  return prisma.job.update({
    where: { id },
    data,
  });
}

export async function deleteJob(id: string) {
  return prisma.job.delete({
    where: { id },
  });
}

export async function getJobsByVendorId(vendorId: string) {
  return prisma.job.findMany({
    where: { vendorId },
    include: {
      _count: {
        select: {
          applications: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

export async function incrementJobViews(id: string) {
  return prisma.job.update({
    where: { id },
    data: {
      views: {
        increment: 1,
      },
    },
  });
}

// ================================
// APPLICATION QUERIES
// ================================

export async function createApplication(data: {
  jobId: string;
  seekerId: string;
  coverLetter?: string;
  proposedRate?: string;
  expectedSalary?: string;
}) {
  return prisma.application.create({
    data,
  });
}

export async function updateApplicationStatus(
  id: string, 
  status: ApplicationStatus
) {
  return prisma.application.update({
    where: { id },
    data: { status },
  });
}

export async function getApplicationsBySeekerId(seekerId: string) {
  return prisma.application.findMany({
    where: { seekerId },
    include: {
      job: {
        include: {
          vendor: {
            include: {
              user: {
                select: {
                  name: true,
                  avatar: true,
                },
              },
            },
          },
        },
      },
    },
    orderBy: {
      appliedAt: 'desc',
    },
  });
}

export async function getApplicationsByJobId(jobId: string) {
  return prisma.application.findMany({
    where: { jobId },
    include: {
      seeker: {
        include: {
          user: {
            select: {
              name: true,
              email: true,
              avatar: true,
            },
          },
        },
      },
    },
    orderBy: {
      appliedAt: 'desc',
    },
  });
}

export async function checkApplicationExists(jobId: string, seekerId: string) {
  const application = await prisma.application.findUnique({
    where: {
      jobId_seekerId: {
        jobId,
        seekerId,
      },
    },
  });
  return !!application;
}

// ================================
// SEEKER PROFILE QUERIES
// ================================

export async function getSeekerProfileByUserId(userId: string) {
  return prisma.seekerProfile.findUnique({
    where: { userId },
    include: {
      user: {
        select: {
          name: true,
          email: true,
          avatar: true,
          isVerified: true,
        },
      },
    },
  });
}

export async function updateSeekerProfile(
  userId: string, 
  data: Partial<{
    bio: string;
    title: string;
    location: string;
    hourlyRate: string;
    availability: AvailabilityType;
    yearsExperience: number;
    skills: string[];
    portfolio: string;
    resume: string;
    phone: string;
  }>
) {
  return prisma.seekerProfile.update({
    where: { userId },
    data,
  });
}

export async function searchSeekers(filters?: {
  skills?: string[];
  location?: string;
  minRate?: number;
  maxRate?: number;
  availability?: AvailabilityType;
}) {
  return prisma.seekerProfile.findMany({
    where: {
      ...(filters?.skills && filters.skills.length > 0 && {
        skills: {
          hasSome: filters.skills,
        },
      }),
      ...(filters?.location && {
        location: { contains: filters.location, mode: 'insensitive' },
      }),
      ...(filters?.availability && {
        availability: filters.availability,
      }),
    },
    include: {
      user: {
        select: {
          name: true,
          email: true,
          avatar: true,
          isVerified: true,
        },
      },
    },
    orderBy: {
      rating: 'desc',
    },
  });
}

// ================================
// VENDOR PROFILE QUERIES
// ================================

export async function getVendorProfileByUserId(userId: string) {
  return prisma.vendorProfile.findUnique({
    where: { userId },
    include: {
      user: {
        select: {
          name: true,
          email: true,
          avatar: true,
        },
      },
      jobs: {
        where: {
          status: 'ACTIVE',
        },
        take: 5,
      },
    },
  });
}

export async function updateVendorProfile(
  userId: string,
  data: Partial<{
    companyName: string;
    companyBio: string;
    industry: string;
    website: string;
    logo: string;
    location: string;
    companySize: string;
  }>
) {
  return prisma.vendorProfile.update({
    where: { userId },
    data,
  });
}

// ================================
// SAVED JOB QUERIES
// ================================

export async function toggleSaveJob(jobId: string, seekerId: string) {
  const existing = await prisma.savedJob.findUnique({
    where: {
      jobId_seekerId: {
        jobId,
        seekerId,
      },
    },
  });

  if (existing) {
    await prisma.savedJob.delete({
      where: {
        id: existing.id,
      },
    });
    return { saved: false };
  } else {
    await prisma.savedJob.create({
      data: {
        jobId,
        seekerId,
      },
    });
    return { saved: true };
  }
}

export async function getSavedJobsBySeekerId(seekerId: string) {
  return prisma.savedJob.findMany({
    where: { seekerId },
    include: {
      job: {
        include: {
          vendor: {
            include: {
              user: {
                select: {
                  name: true,
                  avatar: true,
                },
              },
            },
          },
        },
      },
    },
    orderBy: {
      savedAt: 'desc',
    },
  });
}

// ================================
// NOTIFICATION QUERIES
// ================================

export async function createNotification(data: {
  userId: string;
  type: string;
  title: string;
  message: string;
  link?: string;
}) {
  return prisma.notification.create({
    data: data as any,
  });
}

export async function getNotificationsByUserId(userId: string) {
  return prisma.notification.findMany({
    where: { userId },
    orderBy: {
      createdAt: 'desc',
    },
    take: 50,
  });
}

export async function markNotificationAsRead(id: string) {
  return prisma.notification.update({
    where: { id },
    data: { isRead: true },
  });
}

export async function markAllNotificationsAsRead(userId: string) {
  return prisma.notification.updateMany({
    where: { 
      userId,
      isRead: false,
    },
    data: { isRead: true },
  });
}

export async function getUnreadNotificationCount(userId: string) {
  return prisma.notification.count({
    where: {
      userId,
      isRead: false,
    },
  });
}

// ================================
// HIRE QUERIES
// ================================

export async function createHire(data: {
  jobId: string;
  seekerId: string;
  vendorId: string;
  rate?: string;
  startDate?: Date;
  contractDetails?: string;
}) {
  return prisma.hire.create({
    data,
  });
}

export async function getHiresByVendorId(vendorId: string) {
  return prisma.hire.findMany({
    where: { vendorId },
    include: {
      seeker: {
        include: {
          user: {
            select: {
              name: true,
              email: true,
              avatar: true,
            },
          },
        },
      },
      job: true,
    },
    orderBy: {
      hiredAt: 'desc',
    },
  });
}

export async function getHiresBySeekerId(seekerId: string) {
  return prisma.hire.findMany({
    where: { seekerId },
    include: {
      vendor: {
        include: {
          user: {
            select: {
              name: true,
              avatar: true,
            },
          },
        },
      },
      job: true,
    },
    orderBy: {
      hiredAt: 'desc',
    },
  });
}

// ================================
// INVITATION QUERIES
// ================================

export async function createInvitation(data: {
  jobId: string;
  seekerId: string;
  vendorId: string;
  message?: string;
}) {
  return prisma.invitation.create({
    data,
  });
}

export async function getInvitationsBySeekerId(seekerId: string) {
  return prisma.invitation.findMany({
    where: { seekerId },
    include: {
      job: {
        include: {
          vendor: {
            include: {
              user: {
                select: {
                  name: true,
                  avatar: true,
                },
              },
            },
          },
        },
      },
    },
    orderBy: {
      invitedAt: 'desc',
    },
  });
}

export async function updateInvitationStatus(
  id: string,
  status: 'ACCEPTED' | 'REJECTED'
) {
  return prisma.invitation.update({
    where: { id },
    data: { status },
  });
}

