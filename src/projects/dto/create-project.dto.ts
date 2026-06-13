import { IsString, IsOptional, IsBoolean, IsInt, IsArray, Min, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsUrlOrEmpty } from '../../common/decorators/is-url-or-empty.decorator';

export class CreateProjectDto {
  @ApiProperty() @IsString() @MaxLength(150) title: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(2000) description?: string;
  @ApiPropertyOptional({ type: [String] }) @IsOptional() @IsArray() @IsString({ each: true }) technologies?: string[];
  @ApiPropertyOptional() @IsOptional() @IsUrlOrEmpty() githubUrl?: string;
  @ApiPropertyOptional() @IsOptional() @IsUrlOrEmpty() liveUrl?: string;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() isFeatured?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) order?: number;
}
