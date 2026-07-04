import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreatePersonnelDto {
  @IsString()
  @IsNotEmpty()
  nom: string;

  @IsString()
  @IsNotEmpty()
  dept: string;

  @IsOptional()
  @IsString()
  initials?: string;
}

export class UpdatePersonnelDto {
  @IsOptional()
  @IsString()
  nom?: string;

  @IsOptional()
  @IsString()
  dept?: string;

  @IsOptional()
  @IsString()
  initials?: string;
}

export function buildInitials(nom: string, initials?: string): string {
  if (initials) return initials.toUpperCase();
  return nom
    .split(' ')
    .map((w) => w.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
