import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  findAll(userId: string) {
    return this.prisma.project.findMany({ where: { userId }, orderBy: { order: 'asc' } });
  }

  create(userId: string, dto: CreateProjectDto) {
    return this.prisma.project.create({ data: { ...dto, userId } });
  }

  async update(userId: string, id: string, dto: UpdateProjectDto) {
    await this.checkOwnership(userId, id);
    return this.prisma.project.update({ where: { id }, data: dto });
  }

  async remove(userId: string, id: string) {
    await this.checkOwnership(userId, id);
    await this.prisma.project.delete({ where: { id } });
    return { message: 'Project deleted' };
  }

  async updateImage(userId: string, id: string, imageUrl: string) {
    await this.checkOwnership(userId, id);
    return this.prisma.project.update({ where: { id }, data: { imageUrl } });
  }

  private async checkOwnership(userId: string, id: string) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException('Project not found');
    if (project.userId !== userId) throw new ForbiddenException();
    return project;
  }
}
