import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { SeverityIncident, StatutIncident } from '@prisma/client';

export class CreateIncidentDto {
  @IsString()
  @IsNotEmpty()
  titre: string;

  @IsString()
  @IsNotEmpty()
  desc: string;

  @IsInt()
  equipId: number;

  @IsDateString()
  date: string;

  @IsEnum(SeverityIncident)
  severity: SeverityIncident;

  @IsOptional()
  @IsEnum(StatutIncident)
  statut?: StatutIncident;

  @IsString()
  @IsNotEmpty()
  reporter: string;
}

export class UpdateIncidentDto {
  @IsOptional()
  @IsString()
  titre?: string;

  @IsOptional()
  @IsString()
  desc?: string;

  @IsOptional()
  @IsInt()
  equipId?: number;

  @IsOptional()
  @IsDateString()
  date?: string;

  @IsOptional()
  @IsEnum(SeverityIncident)
  severity?: SeverityIncident;

  @IsOptional()
  @IsEnum(StatutIncident)
  statut?: StatutIncident;

  @IsOptional()
  @IsString()
  reporter?: string;
}
