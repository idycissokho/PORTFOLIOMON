import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ExperiencesService } from './experiences.service';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Experiences')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('experiences')
export class ExperiencesController {
  constructor(private experiencesService: ExperiencesService) {}

  @Get()
  @ApiOperation({ summary: 'Get my experiences' })
  findAll(@CurrentUser('id') userId: string) {
    return this.experiencesService.findAll(userId);
  }

  @Post()
  @ApiOperation({ summary: 'Create experience' })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateExperienceDto) {
    return this.experiencesService.create(userId, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update experience' })
  update(@CurrentUser('id') userId: string, @Param('id') id: string, @Body() dto: UpdateExperienceDto) {
    return this.experiencesService.update(userId, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete experience' })
  remove(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.experiencesService.remove(userId, id);
  }
}
