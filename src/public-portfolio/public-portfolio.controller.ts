import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PublicPortfolioService } from './public-portfolio.service';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Public Portfolio')
@Controller('portfolio')
export class PublicPortfolioController {
  constructor(private publicPortfolioService: PublicPortfolioService) {}

  @Public()
  @Get(':slug')
  @ApiOperation({ summary: 'Get public portfolio by slug' })
  findBySlug(@Param('slug') slug: string) {
    return this.publicPortfolioService.findBySlug(slug);
  }
}
