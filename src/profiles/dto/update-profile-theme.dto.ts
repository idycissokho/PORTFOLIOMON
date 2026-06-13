import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateProfileThemeDto {
  @ApiProperty({ example: 'theme_developer' })
  @IsString()
  themeId: string;
}
