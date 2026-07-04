import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { StatutEquipement } from '@prisma/client';

export class CreateEquipementDto {
  @IsString()
  @IsNotEmpty()
  nom: string;

  @IsString()
  @IsNotEmpty()
  type: string;

  @IsString()
  @IsNotEmpty()
  icon: string;

  @IsEnum(StatutEquipement)
  statut: StatutEquipement;

  @IsString()
  @IsNotEmpty()
  ip: string;

  @IsString()
  @IsNotEmpty()
  serie: string;

  @IsString()
  @IsNotEmpty()
  dept: string;

  @IsString()
  @IsNotEmpty()
  userLabel: string;

  @IsOptional()
  @IsInt()
  personnelId?: number;
}

export class UpdateEquipementDto {
  @IsOptional()
  @IsString()
  nom?: string;

  @IsOptional()
  @IsString()
  type?: string;

  @IsOptional()
  @IsString()
  icon?: string;

  @IsOptional()
  @IsEnum(StatutEquipement)
  statut?: StatutEquipement;

  @IsOptional()
  @IsString()
  ip?: string;

  @IsOptional()
  @IsString()
  serie?: string;

  @IsOptional()
  @IsString()
  dept?: string;

  @IsOptional()
  @IsString()
  userLabel?: string;

  @IsOptional()
  @IsInt()
  personnelId?: number | null;
}
