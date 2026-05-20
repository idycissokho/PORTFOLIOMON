import { IsString, IsOptional, IsBoolean, IsInt, Min, Max, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEducationDto {
  @ApiProperty() @IsString() @MaxLength(150) school: string;
  @ApiProperty() @IsString() @MaxLength(150) degree: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(150) fieldOfStudy?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(1000) description?: string;
  @ApiProperty() @IsInt() @Min(1950) @Max(2100) startYear: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1950) @Max(2100) endYear?: number;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() isCurrent?: boolean;
}
