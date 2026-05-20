import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SkillsService } from './skills.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Skills')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('skills')
export class SkillsController {
  constructor(private skillsService: SkillsService) {}

  @Get()
  @ApiOperation({ summary: 'Get my skills' })
  findAll(@CurrentUser('id') userId: string) {
    return this.skillsService.findAll(userId);
  }

  @Post()
  @ApiOperation({ summary: 'Add skill' })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateSkillDto) {
    return this.skillsService.create(userId, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update skill' })
  update(@CurrentUser('id') userId: string, @Param('id') id: string, @Body() dto: UpdateSkillDto) {
    return this.skillsService.update(userId, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete skill' })
  remove(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.skillsService.remove(userId, id);
  }
}
