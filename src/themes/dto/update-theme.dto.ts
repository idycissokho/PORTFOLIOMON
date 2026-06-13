import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateThemeDto } from './create-theme.dto';

export class UpdateThemeDto extends PartialType(OmitType(CreateThemeDto, ['id'] as const)) {}
