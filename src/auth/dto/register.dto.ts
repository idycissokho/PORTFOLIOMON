import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'idy@portfolio.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password@123', minLength: 8 })
  @IsString()
  @MinLength(8)
  @MaxLength(50)
  password: string;

  @ApiProperty({ example: 'Idy' })
  @IsString()
  @MinLength(2)
  firstName: string;

  @ApiProperty({ example: 'Cissokho' })
  @IsString()
  @MinLength(2)
  lastName: string;
}
