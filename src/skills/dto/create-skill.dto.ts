import { IsString, IsOptional, IsEnum, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SkillLevel } from '@prisma/client';

export class CreateSkillDto {
  @ApiProperty() @IsString() @MaxLength(100) name: string;
  @ApiPropertyOptional({ enum: SkillLevel }) @IsOptional() @IsEnum(SkillLevel) level?: SkillLevel;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100) category?: string;
}
