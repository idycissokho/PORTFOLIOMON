import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';

@Injectable()
export class SkillsService {
  constructor(private prisma: PrismaService) {}

  findAll(userId: string) {
    return this.prisma.skill.findMany({ where: { userId }, orderBy: { category: 'asc' } });
  }

  create(userId: string, dto: CreateSkillDto) {
    return this.prisma.skill.create({ data: { ...dto, userId } });
  }

  async update(userId: string, id: string, dto: UpdateSkillDto) {
    await this.checkOwnership(userId, id);
    return this.prisma.skill.update({ where: { id }, data: dto });
  }

  async remove(userId: string, id: string) {
    await this.checkOwnership(userId, id);
    await this.prisma.skill.delete({ where: { id } });
    return { message: 'Skill deleted' };
  }

  private async checkOwnership(userId: string, id: string) {
    const skill = await this.prisma.skill.findUnique({ where: { id } });
    if (!skill) throw new NotFoundException('Skill not found');
    if (skill.userId !== userId) throw new ForbiddenException();
    return skill;
  }
}
