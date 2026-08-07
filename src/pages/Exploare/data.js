const avatar = "/images/default-avatar.png";

export const problems = [
  {
    id: 1,
    title: "React Query cache invalidation after mutation",
    description:
      "After creating a new resource using TanStack Query mutation, the list query does not refresh automatically even after invalidateQueries(). Looking for the recommended production approach.",
    category: "Frontend",
    status: "Open",
    trending: true,
    bookmarked: true,
    votes: 48,
    comments: 12,
    views: 684,
    timeAgo: "2 hours ago",
    tags: ["react", "tanstack-query", "cache"],
    author: {
      name: "Sarah Chen",
      role: "Frontend Engineer",
      avatar,
    },
  },

  {
    id: 2,
    title: "JWT Refresh Token Rotation Race Condition",
    description:
      "Two simultaneous refresh requests invalidate user sessions. Looking for a scalable refresh token rotation strategy using Redis.",
    category: "Security",
    status: "Solved",
    trending: true,
    bookmarked: false,
    votes: 91,
    comments: 23,
    views: 1502,
    timeAgo: "6 hours ago",
    tags: ["jwt", "redis", "authentication"],
    author: {
      name: "Alex Rodriguez",
      role: "Security Engineer",
      avatar,
    },
  },

  {
    id: 3,
    title: "Docker container memory leak in Node.js",
    description:
      "Memory usage continuously increases after deployment. Heap snapshots don't clearly identify the leak source.",
    category: "DevOps",
    status: "Open",
    trending: false,
    bookmarked: false,
    votes: 63,
    comments: 18,
    views: 918,
    timeAgo: "1 day ago",
    tags: ["docker", "nodejs", "memory"],
    author: {
      name: "Priya Sharma",
      role: "DevOps Engineer",
      avatar,
    },
  },

  {
    id: 4,
    title: "Prisma connection pooling timeout",
    description:
      "Intermittent PostgreSQL connection timeout errors when deploying Prisma on serverless platforms.",
    category: "Database",
    status: "Solved",
    trending: false,
    bookmarked: true,
    votes: 82,
    comments: 16,
    views: 1095,
    timeAgo: "8 hours ago",
    tags: ["postgresql", "prisma", "database"],
    author: {
      name: "Marcus Kim",
      role: "Backend Engineer",
      avatar,
    },
  },

  {
    id: 5,
    title: "Next.js streaming SSR hydration mismatch",
    description:
      "Streaming with nested Suspense boundaries causes hydration mismatch warnings in production.",
    category: "Frontend",
    status: "Open",
    trending: true,
    bookmarked: false,
    votes: 75,
    comments: 19,
    views: 1306,
    timeAgo: "5 hours ago",
    tags: ["nextjs", "react", "ssr"],
    author: {
      name: "Jamie Liu",
      role: "React Developer",
      avatar,
    },
  },

  {
    id: 6,
    title: "Kubernetes HPA not scaling pods",
    description:
      "Horizontal Pod Autoscaler is not reacting to Prometheus metrics despite KEDA configuration.",
    category: "DevOps",
    status: "Open",
    trending: false,
    bookmarked: false,
    votes: 58,
    comments: 11,
    views: 810,
    timeAgo: "3 days ago",
    tags: ["kubernetes", "keda", "prometheus"],
    author: {
      name: "Omar Hassan",
      role: "Cloud Engineer",
      avatar,
    },
  },

  {
    id: 7,
    title: "MongoDB aggregation performance optimization",
    description:
      "Complex aggregation pipeline becomes extremely slow with more than two million records.",
    category: "Database",
    status: "Solved",
    trending: false,
    bookmarked: true,
    votes: 102,
    comments: 27,
    views: 1870,
    timeAgo: "4 days ago",
    tags: ["mongodb", "aggregation", "performance"],
    author: {
      name: "David Wilson",
      role: "Database Engineer",
      avatar,
    },
  },

  {
    id: 8,
    title: "Express API rate limiting strategy",
    description:
      "Need an efficient production-ready rate limiter for authentication and public APIs.",
    category: "Backend",
    status: "Open",
    trending: false,
    bookmarked: false,
    votes: 44,
    comments: 9,
    views: 590,
    timeAgo: "10 hours ago",
    tags: ["express", "nodejs", "api"],
    author: {
      name: "Ananya Gupta",
      role: "Backend Developer",
      avatar,
    },
  },

  {
    id: 9,
    title: "Redis Pub/Sub vs RabbitMQ for notifications",
    description:
      "Choosing the right event-driven architecture for a scalable notification service.",
    category: "Backend",
    status: "Open",
    trending: true,
    bookmarked: false,
    votes: 67,
    comments: 14,
    views: 1040,
    timeAgo: "12 hours ago",
    tags: ["redis", "rabbitmq", "microservices"],
    author: {
      name: "Michael Brown",
      role: "Software Architect",
      avatar,
    },
  },

  {
    id: 10,
    title: "React virtualized table performance",
    description:
      "Rendering 100k rows causes lag even with virtualization. Looking for optimization techniques.",
    category: "Frontend",
    status: "Solved",
    trending: false,
    bookmarked: false,
    votes: 95,
    comments: 22,
    views: 1725,
    timeAgo: "2 days ago",
    tags: ["react", "performance", "virtualization"],
    author: {
      name: "Emily Davis",
      role: "Senior Frontend Engineer",
      avatar,
    },
  },

  {
    id: 11,
    title: "CI/CD deployment with GitHub Actions",
    description:
      "Need a production-ready workflow for deploying MERN applications to VPS using Docker.",
    category: "DevOps",
    status: "Open",
    trending: false,
    bookmarked: true,
    votes: 70,
    comments: 17,
    views: 1208,
    timeAgo: "1 day ago",
    tags: ["github-actions", "docker", "deployment"],
    author: {
      name: "Daniel Lee",
      role: "DevOps Engineer",
      avatar,
    },
  },

  {
    id: 12,
    title: "Preventing XSS attacks in Express APIs",
    description:
      "Looking for best practices using Helmet, express-mongo-sanitize and input validation for production.",
    category: "Security",
    status: "Solved",
    trending: false,
    bookmarked: false,
    votes: 118,
    comments: 31,
    views: 2234,
    timeAgo: "5 days ago",
    tags: ["security", "helmet", "express"],
    author: {
      name: "Sophia Martin",
      role: "Cyber Security Engineer",
      avatar,
    },
  },
];