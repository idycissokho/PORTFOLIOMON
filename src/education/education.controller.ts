import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { EducationService } from './education.service';
import { CreateEducationDto } from './dto/create-education.dto';
import { UpdateEducationDto } from './dto/update-education.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Education')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('education')
export class EducationController {
  constructor(private educationService: EducationService) {}

  @Get()
  @ApiOperation({ summary: 'Get my education' })
  findAll(@CurrentUser('id') userId: string) {
    return this.educationService.findAll(userId);
  }

  @Post()
  @ApiOperation({ summary: 'Add education' })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateEducationDto) {
    return this.educationService.create(userId, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update education' })
  update(@CurrentUser('id') userId: string, @Param('id') id: string, @Body() dto: UpdateEducationDto) {
    return this.educationService.update(userId, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete education' })
  remove(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.educationService.remove(userId, id);
  }
}
