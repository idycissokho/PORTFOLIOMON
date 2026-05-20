import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEducationDto } from './dto/create-education.dto';
import { UpdateEducationDto } from './dto/update-education.dto';

@Injectable()
export class EducationService {
  constructor(private prisma: PrismaService) {}

  findAll(userId: string) {
    return this.prisma.education.findMany({
      where: { userId },
      orderBy: { startYear: 'desc' },
    });
  }

  create(userId: string, dto: CreateEducationDto) {
    return this.prisma.education.create({ data: { ...dto, userId } });
  }

  async update(userId: string, id: string, dto: UpdateEducationDto) {
    await this.checkOwnership(userId, id);
    return this.prisma.education.update({ where: { id }, data: dto });
  }

  async remove(userId: string, id: string) {
    await this.checkOwnership(userId, id);
    await this.prisma.education.delete({ where: { id } });
    return { message: 'Education deleted' };
  }

  private async checkOwnership(userId: string, id: string) {
    const edu = await this.prisma.education.findUnique({ where: { id } });
    if (!edu) throw new NotFoundException('Education not found');
    if (edu.userId !== userId) throw new ForbiddenException();
    return edu;
  }
}
