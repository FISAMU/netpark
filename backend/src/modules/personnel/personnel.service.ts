import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/prisma/prisma.service';
import {
  CreatePersonnelDto,
  UpdatePersonnelDto,
  buildInitials,
} from './application/dto/personnel.dto';

@Injectable()
export class PersonnelService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const rows = await this.prisma.personnel.findMany({
      include: { equipements: true },
      orderBy: { id: 'asc' },
    });

    return rows.map((p) => ({
      id: p.id,
      nom: p.nom,
      dept: p.dept,
      initials: p.initials,
      equips: p.equipements.map((e) => e.id),
    }));
  }

  async findOne(id: number) {
    const p = await this.prisma.personnel.findUnique({
      where: { id },
      include: { equipements: true },
    });
    if (!p) throw new NotFoundException('Employé introuvable');
    return {
      id: p.id,
      nom: p.nom,
      dept: p.dept,
      initials: p.initials,
      equips: p.equipements.map((e) => e.id),
    };
  }

  async create(dto: CreatePersonnelDto) {
    const row = await this.prisma.personnel.create({
      data: {
        nom: dto.nom,
        dept: dto.dept,
        initials: buildInitials(dto.nom, dto.initials),
      },
      include: { equipements: true },
    });
    return {
      id: row.id,
      nom: row.nom,
      dept: row.dept,
      initials: row.initials,
      equips: [],
    };
  }

  async update(id: number, dto: UpdatePersonnelDto) {
    const existing = await this.prisma.personnel.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Employé introuvable');

    const nom = dto.nom ?? existing.nom;
    const row = await this.prisma.personnel.update({
      where: { id },
      data: {
        nom: dto.nom,
        dept: dto.dept,
        initials: dto.initials ?? buildInitials(nom, dto.initials),
      },
      include: { equipements: true },
    });

    return {
      id: row.id,
      nom: row.nom,
      dept: row.dept,
      initials: row.initials,
      equips: row.equipements.map((e) => e.id),
    };
  }

  async remove(id: number) {
    await this.prisma.personnel.delete({ where: { id } });
    return { deleted: true };
  }
}
