import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, ParseBoolPipe, Optional } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ThemesService } from './themes.service';
import { CreateThemeDto } from './dto/create-theme.dto';
import { UpdateThemeDto } from './dto/update-theme.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@ApiTags('Themes')
@Controller('themes')
export class ThemesController {
  constructor(private themesService: ThemesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all active themes' })
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'premium', required: false, type: Boolean })
  findAll(
    @Query('category') category?: string,
    @Query('premium', new ParseBoolPipe({ optional: true })) premium?: boolean,
  ) {
    return this.themesService.findAll(category, premium);
  }

  @Get('active')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: "Get current user's active theme" })
  getActiveTheme(@CurrentUser('id') userId: string) {
    return this.themesService.getActiveTheme(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a theme by id' })
  findOne(@Param('id') id: string) {
    return this.themesService.findOne(id);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a theme (Admin)' })
  create(@Body() dto: CreateThemeDto) {
    return this.themesService.create(dto);
  }

  @Put(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update a theme (Admin)' })
  update(@Param('id') id: string, @Body() dto: UpdateThemeDto) {
    return this.themesService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete a theme (Admin)' })
  remove(@Param('id') id: string) {
    return this.themesService.remove(id);
  }
}
