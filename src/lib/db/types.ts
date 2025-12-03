/**
 * Database Type Exports for Lumière Job Portal
 * 
 * Re-exports commonly used Prisma types for easier imports
 * and better type safety throughout the application.
 */

import type { Prisma } from '@prisma/client';

// ================================
// USER TYPES
// ================================

export type User = Prisma.UserGetPayload<{
  include: {
    seekerProfile: true;
    vendorProfile: true;
  };
}>;

export type UserWithProfile = Prisma.UserGetPayload<{
  include: {
    seekerProfile: true;
    vendorProfile: true;
  };
}>;

// ================================
// SEEKER TYPES
// ================================

export type SeekerProfile = Prisma.SeekerProfileGetPayload<{
  include: {
    user: {
      select: {
        name: true;
        email: true;
        avatar: true;
        isVerified: true;
      };
    };
  };
}>;

export type SeekerWithApplications = Prisma.SeekerProfileGetPayload<{
  include: {
    user: true;
    applications: true;
  };
}>;

// ================================
// VENDOR TYPES
// ================================

export type VendorProfile = Prisma.VendorProfileGetPayload<{
  include: {
    user: {
      select: {
        name: true;
        email: true;
        avatar: true;
      };
    };
  };
}>;

export type VendorWithJobs = Prisma.VendorProfileGetPayload<{
  include: {
    user: true;
    jobs: true;
  };
}>;

// ================================
// JOB TYPES
// ================================

export type Job = Prisma.JobGetPayload<{
  include: {
    vendor: {
      include: {
        user: {
          select: {
            name: true;
            avatar: true;
          };
        };
      };
    };
  };
}>;

export type JobWithDetails = Prisma.JobGetPayload<{
  include: {
    vendor: {
      include: {
        user: {
          select: {
            name: true;
            email: true;
            avatar: true;
          };
        };
      };
    };
    applications: {
      include: {
        seeker: {
          include: {
            user: {
              select: {
                name: true;
                email: true;
                avatar: true;
              };
            };
          };
        };
      };
    };
    _count: {
      select: {
        applications: true;
        savedBy: true;
      };
    };
  };
}>;

export type JobWithCounts = Prisma.JobGetPayload<{
  include: {
    vendor: true;
    _count: {
      select: {
        applications: true;
        savedBy: true;
      };
    };
  };
}>;

// ================================
// APPLICATION TYPES
// ================================

export type Application = Prisma.ApplicationGetPayload<{
  include: {
    job: {
      include: {
        vendor: {
          include: {
            user: {
              select: {
                name: true;
                avatar: true;
              };
            };
          };
        };
      };
    };
    seeker: {
      include: {
        user: {
          select: {
            name: true;
            email: true;
            avatar: true;
          };
        };
      };
    };
  };
}>;

export type ApplicationWithDetails = Prisma.ApplicationGetPayload<{
  include: {
    job: true;
    seeker: {
      include: {
        user: true;
      };
    };
  };
}>;

// ================================
// SAVED JOB TYPES
// ================================

export type SavedJob = Prisma.SavedJobGetPayload<{
  include: {
    job: {
      include: {
        vendor: {
          include: {
            user: {
              select: {
                name: true;
                avatar: true;
              };
            };
          };
        };
      };
    };
  };
}>;

// ================================
// HIRE TYPES
// ================================

export type Hire = Prisma.HireGetPayload<{
  include: {
    job: true;
    seeker: {
      include: {
        user: {
          select: {
            name: true;
            email: true;
            avatar: true;
          };
        };
      };
    };
    vendor: {
      include: {
        user: {
          select: {
            name: true;
            avatar: true;
          };
        };
      };
    };
  };
}>;

// ================================
// INVITATION TYPES
// ================================

export type Invitation = Prisma.InvitationGetPayload<{
  include: {
    job: {
      include: {
        vendor: {
          include: {
            user: {
              select: {
                name: true;
                avatar: true;
              };
            };
          };
        };
      };
    };
    seeker: {
      include: {
        user: {
          select: {
            name: true;
            email: true;
            avatar: true;
          };
        };
      };
    };
  };
}>;

// ================================
// NOTIFICATION TYPES
// ================================

export type Notification = Prisma.NotificationGetPayload<{}>;

// ================================
// ENUM RE-EXPORTS
// ================================

export {
  UserRole,
  JobType,
  ExperienceLevel,
  JobStatus,
  ApplicationStatus,
  InvitationStatus,
  AvailabilityType,
  NotificationType,
} from '@prisma/client';

