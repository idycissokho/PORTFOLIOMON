import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CvService {
  constructor(private prisma: PrismaService) {}

  async getMyData(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        slug: true,
        profile: true,
        experiences: { orderBy: { startDate: 'desc' } },
        education: { orderBy: { startYear: 'desc' } },
        skills: { orderBy: { category: 'asc' } },
        projects: { orderBy: { order: 'asc' } },
      },
    });

    if (!user) throw new NotFoundException('User not found');

    return user;
  }
}
