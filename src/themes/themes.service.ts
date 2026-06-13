import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateThemeDto } from './dto/create-theme.dto';
import { UpdateThemeDto } from './dto/update-theme.dto';

@Injectable()
export class ThemesService {
  constructor(private prisma: PrismaService) {}

  findAll(category?: string, premium?: boolean) {
    return this.prisma.theme.findMany({
      where: {
        isActive: true,
        ...(category && { category }),
        ...(premium !== undefined && { isPremium: premium }),
      },
      orderBy: { sortOrder: 'asc' },
    });
  }

  async findOne(id: string) {
    const theme = await this.prisma.theme.findUnique({ where: { id } });
    if (!theme) throw new NotFoundException('Theme not found');
    return theme;
  }

  async getActiveTheme(userId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
      include: { theme: true },
    });
    return profile?.theme ?? null;
  }

  create(dto: CreateThemeDto) {
    return this.prisma.theme.create({ data: dto });
  }

  async update(id: string, dto: UpdateThemeDto) {
    await this.findOne(id);
    return this.prisma.theme.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.theme.delete({ where: { id } });
  }

  async applyTheme(userId: string, themeId: string) {
    const theme = await this.findOne(themeId);

    if (theme.isPremium) {
      const user = await this.prisma.user.findUnique({ where: { id: userId } });
      if (user?.role !== 'ADMIN') {
        throw new ForbiddenException('This theme requires a premium subscription');
      }
    }

    return this.prisma.profile.update({
      where: { userId },
      data: { themeId },
      include: { theme: true },
    });
  }
}
