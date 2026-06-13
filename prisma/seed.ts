import { PrismaClient, SkillLevel } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Seed themes
  const THEMES = [
    {
      id: 'theme_developer',
      name: 'Dark Developer',
      description: 'Design sombre moderne avec accent orange, idéal pour les profils tech',
      category: 'dark',
      isPremium: false,
      sortOrder: 1,
      colors: {
        bg: '#0A0A0F', 'bg-2': '#121218', 'bg-3': '#1A1A24', 'bg-4': '#22222E',
        'surface-card': '#14141E', 'surface-card-2': '#1A1A26',
        surface: '#0E0E16', border: 'rgba(255,255,255,0.06)',
        text: '#E8E8F0', 'text-muted': '#8888A0', 'text-subtle': '#555566',
        accent: '#FC6D26', 'accent-2': '#E85D1A', 'accent-3': '#FF8C4A',
        'navbar-bg': 'rgba(10,10,15,0.85)', 'navbar-mobile-bg': '#0A0A0F',
      },
      typography: { fontDisplay: "'Clash Display', sans-serif", fontBody: "'Inter', sans-serif" },
      borderRadius: 'rounded',
    },
    {
      id: 'theme_minimal',
      name: 'Minimal Light',
      description: 'Design clair et épuré avec accent violet, parfait pour les créatifs',
      category: 'light',
      isPremium: false,
      sortOrder: 2,
      colors: {
        bg: '#F8F8FC', 'bg-2': '#F0F0F6', 'bg-3': '#E8E8F0', 'bg-4': '#DEDEE8',
        'surface-card': '#FFFFFF', 'surface-card-2': '#F8F8FC',
        surface: '#F0F0F6', border: 'rgba(0,0,0,0.08)',
        text: '#1F1E24', 'text-muted': '#6B6B80', 'text-subtle': '#9A9AB0',
        accent: '#6B4FBB', 'accent-2': '#5A3FA8', 'accent-3': '#8B6FD8',
        'navbar-bg': 'rgba(248,248,252,0.9)', 'navbar-mobile-bg': '#F8F8FC',
      },
      typography: { fontDisplay: "'Helvetica Neue', sans-serif", fontBody: "'Inter', sans-serif" },
      borderRadius: 'rounded',
    },
    {
      id: 'theme_creative',
      name: 'Creative Pro',
      description: 'Design premium avec animations fluides et effet de profondeur',
      category: 'creative',
      isPremium: true,
      sortOrder: 3,
      colors: {
        bg: '#0F0F20', 'bg-2': '#1A1A30', 'bg-3': '#222238', 'bg-4': '#2A2A42',
        'surface-card': '#16162A', 'surface-card-2': '#1E1E34',
        surface: '#121224', border: 'rgba(255,255,255,0.08)',
        text: '#F0F0FF', 'text-muted': '#8888BB', 'text-subtle': '#555588',
        accent: '#7C5CFC', 'accent-2': '#6B4BEB', 'accent-3': '#9B7CFF',
        'navbar-bg': 'rgba(15,15,32,0.9)', 'navbar-mobile-bg': '#0F0F20',
      },
      typography: { fontDisplay: "'Space Grotesk', sans-serif", fontBody: "'Inter', sans-serif" },
      borderRadius: 'pill',
    },
    {
      id: 'theme_dark_pro',
      name: 'Dark Pro',
      description: 'Thème sombre premium avec effets glassmorphism',
      category: 'dark',
      isPremium: true,
      sortOrder: 4,
      colors: {
        bg: '#080810', 'bg-2': '#101020', 'bg-3': '#18182A', 'bg-4': '#202032',
        'surface-card': '#0E0E1E', 'surface-card-2': '#161628',
        surface: '#0A0A18', border: 'rgba(255,255,255,0.05)',
        text: '#E8E8FF', 'text-muted': '#707098', 'text-subtle': '#484860',
        accent: '#00D4AA', 'accent-2': '#00B894', 'accent-3': '#55EFC4',
        'navbar-bg': 'rgba(8,8,16,0.85)', 'navbar-mobile-bg': '#080810',
      },
      typography: { fontDisplay: "'SF Pro Display', sans-serif", fontBody: "'Inter', sans-serif" },
      borderRadius: 'sharp',
    },
  ];

  for (const theme of THEMES) {
    await prisma.theme.upsert({ where: { id: theme.id }, update: theme, create: theme });
  }

  const adminHash = await bcrypt.hash('Admin@123456', 10);
  const userHash = await bcrypt.hash('User@123456', 10);

  await prisma.user.upsert({
    where: { email: 'admin@portfolio.com' },
    update: {},
    create: {
      email: 'admin@portfolio.com',
      password: adminHash,
      slug: 'admin',
      role: 'ADMIN',
      profile: {
        create: { firstName: 'Admin', lastName: 'Portfolio', jobTitle: 'Platform Administrator', isPublic: false },
      },
    },
  });

  const demo = await prisma.user.upsert({
    where: { email: 'idy@portfolio.com' },
    update: {},
    create: {
      email: 'idy@portfolio.com',
      password: userHash,
      slug: 'idy-cissokho',
      profile: {
        create: {
          firstName: 'Idy',
          lastName: 'Cissokho',
          jobTitle: 'Full Stack Developer',
          bio: 'Passionate developer building modern web and mobile applications.',
          location: 'Paris, France',
          github: 'https://github.com/idy-cissokho',
          linkedin: 'https://linkedin.com/in/idy-cissokho',
          isPublic: true,
          themeId: 'theme_developer',
        },
      },
    },
  });

  await prisma.experience.createMany({
    skipDuplicates: true,
    data: [
      {
        userId: demo.id,
        company: 'Tech Corp',
        position: 'Senior Flutter Developer',
        description: 'Built cross-platform mobile applications.',
        startDate: new Date('2022-01-01'),
        isCurrent: true,
      },
      {
        userId: demo.id,
        company: 'Startup XYZ',
        position: 'Backend Developer',
        description: 'Developed REST APIs with NestJS and PostgreSQL.',
        startDate: new Date('2020-06-01'),
        endDate: new Date('2021-12-31'),
      },
    ],
  });

  await prisma.education.createMany({
    skipDuplicates: true,
    data: [
      {
        userId: demo.id,
        school: 'Université Paris-Saclay',
        degree: 'Master',
        fieldOfStudy: 'Computer Science',
        startYear: 2018,
        endYear: 2020,
      },
    ],
  });

  await prisma.skill.createMany({
    skipDuplicates: true,
    data: [
      { userId: demo.id, name: 'Flutter', level: SkillLevel.EXPERT, category: 'Mobile' },
      { userId: demo.id, name: 'NestJS', level: SkillLevel.ADVANCED, category: 'Backend' },
      { userId: demo.id, name: 'PostgreSQL', level: SkillLevel.ADVANCED, category: 'Database' },
      { userId: demo.id, name: 'TypeScript', level: SkillLevel.EXPERT, category: 'Language' },
    ],
  });

  await prisma.project.createMany({
    skipDuplicates: true,
    data: [
      {
        userId: demo.id,
        title: 'Portfolio SaaS',
        description: 'A modern portfolio platform built with Flutter and NestJS.',
        technologies: ['Flutter', 'NestJS', 'PostgreSQL', 'Prisma'],
        githubUrl: 'https://github.com/idy-cissokho/portfolio-saas',
        isFeatured: true,
        order: 0,
      },
    ],
  });

  console.log('✅ Seed completed');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
