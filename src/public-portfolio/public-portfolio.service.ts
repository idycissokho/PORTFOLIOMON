import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PublicPortfolioService {
  constructor(private prisma: PrismaService) {}

  async findBySlug(slug: string) {
    const user = await this.prisma.user.findUnique({
      where: { slug },
      select: {
        id: true,
        slug: true,
        profile: true,
        experiences: { orderBy: { startDate: 'desc' } },
        education: { orderBy: { startYear: 'desc' } },
        skills: { orderBy: { category: 'asc' } },
        projects: { orderBy: { order: 'asc' } },
      },
    });

    if (!user) throw new NotFoundException('Portfolio not found');
    if (!user.profile?.isPublic) throw new NotFoundException('Portfolio not found');

    const { id, ...portfolio } = user;
    return portfolio;
  }
}
