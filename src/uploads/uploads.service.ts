import { Injectable, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectsService } from '../projects/projects.service';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class UploadsService {
  constructor(
    private prisma: PrismaService,
    private projectsService: ProjectsService,
    private config: ConfigService,
  ) {}

  async uploadAvatar(userId: string, file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file provided');
    const url = this.buildUrl(file.filename, 'avatars');
    await this.deleteOldFile(userId, 'avatar');
    await this.prisma.profile.update({ where: { userId }, data: { avatarUrl: url } });
    return { avatarUrl: url };
  }

  async uploadCv(userId: string, file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file provided');
    const url = this.buildUrl(file.filename, 'cvs');
    await this.deleteOldFile(userId, 'cv');
    await this.prisma.profile.update({ where: { userId }, data: { cvUrl: url } });
    return { cvUrl: url };
  }

  async uploadProjectImage(userId: string, projectId: string, file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file provided');
    const url = this.buildUrl(file.filename, 'projects');
    await this.projectsService.updateImage(userId, projectId, url);
    return { imageUrl: url };
  }

  private buildUrl(filename: string, folder: string): string {
    const appUrl = this.config.get<string>('app.appUrl');
    return `${appUrl}/uploads/${folder}/${filename}`;
  }

  private async deleteOldFile(userId: string, type: 'avatar' | 'cv') {
    const profile = await this.prisma.profile.findUnique({ where: { userId } });
    if (!profile) return;
    const oldUrl = type === 'avatar' ? profile.avatarUrl : profile.cvUrl;
    if (!oldUrl) return;
    try {
      const filename = oldUrl.split('/uploads/')[1];
      if (filename) {
        const uploadDest = this.config.get<string>('upload.dest') ?? './uploads';
        fs.unlinkSync(path.join(uploadDest, filename));
      }
    } catch (_) {}
  }
}
