import { Controller, Get, Patch, Body, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ProfilesService } from './profiles.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdateProfileThemeDto } from './dto/update-profile-theme.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ThemesService } from '../themes/themes.service';

@ApiTags('Profiles')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('profiles')
export class ProfilesController {
  constructor(
    private profilesService: ProfilesService,
    private themesService: ThemesService,
  ) {}

  @Get('me')
  @ApiOperation({ summary: 'Get my profile' })
  getMyProfile(@CurrentUser('id') userId: string) {
    return this.profilesService.findByUserId(userId);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update my profile' })
  updateMyProfile(@CurrentUser('id') userId: string, @Body() dto: UpdateProfileDto) {
    return this.profilesService.update(userId, dto);
  }

  @Patch('me/theme')
  @ApiOperation({ summary: 'Change profile theme' })
  updateTheme(@CurrentUser('id') userId: string, @Body() dto: UpdateProfileThemeDto) {
    return this.themesService.applyTheme(userId, dto.themeId);
  }

  @Patch('me/publish')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Toggle portfolio visibility' })
  publishPortfolio(@CurrentUser('id') userId: string, @Body('isPublic') isPublic: boolean) {
    return this.profilesService.update(userId, { isPublic });
  }
}
