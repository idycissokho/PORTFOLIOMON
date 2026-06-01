import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CvService } from './cv.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('CV')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cv')
export class CvController {
  constructor(private cvService: CvService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get all my portfolio data for CV generation' })
  getMyData(@CurrentUser('id') userId: string) {
    return this.cvService.getMyData(userId);
  }
}
