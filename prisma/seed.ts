import { PrismaClient, SkillLevel } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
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
