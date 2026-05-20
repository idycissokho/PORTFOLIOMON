import { Module } from '@nestjs/common';
import { PublicPortfolioService } from './public-portfolio.service';
import { PublicPortfolioController } from './public-portfolio.controller';

@Module({
  controllers: [PublicPortfolioController],
  providers: [PublicPortfolioService],
})
export class PublicPortfolioModule {}
