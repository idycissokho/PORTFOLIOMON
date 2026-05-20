import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';

@Injectable()
export class ExperiencesService {
  constructor(private prisma: PrismaService) {}

  findAll(userId: string) {
    return this.prisma.experience.findMany({
      where: { userId },
      orderBy: { startDate: 'desc' },
    });
  }

  async create(userId: string, dto: CreateExperienceDto) {
    return this.prisma.experience.create({
      data: { ...dto, userId, startDate: new Date(dto.startDate), endDate: dto.endDate ? new Date(dto.endDate) : null },
    });
  }

  async update(userId: string, id: string, dto: UpdateExperienceDto) {
    await this.checkOwnership(userId, id);
    const data: any = { ...dto };
    if (dto.startDate) data.startDate = new Date(dto.startDate);
    if (dto.endDate) data.endDate = new Date(dto.endDate);
    return this.prisma.experience.update({ where: { id }, data });
  }

  async remove(userId: string, id: string) {
    await this.checkOwnership(userId, id);
    await this.prisma.experience.delete({ where: { id } });
    return { message: 'Experience deleted' };
  }

  private async checkOwnership(userId: string, id: string) {
    const exp = await this.prisma.experience.findUnique({ where: { id } });
    if (!exp) throw new NotFoundException('Experience not found');
    if (exp.userId !== userId) throw new ForbiddenException();
    return exp;
  }
}
