import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/prisma/prisma.service';
import { ActivityType, StatutEquipement } from '@prisma/client';
import {
  CreateEquipementDto,
  UpdateEquipementDto,
} from './application/dto/equipement.dto';

function mapEquipement(e: {
  id: number;
  nom: string;
  type: string;
  icon: string;
  statut: StatutEquipement;
  ip: string;
  serie: string;
  dept: string;
  userLabel: string;
  personnelId: number | null;
  personnel?: { nom: string } | null;
}) {
  return {
    id: e.id,
    nom: e.nom,
    type: e.type,
    icon: e.icon,
    statut: e.statut,
    ip: e.ip,
    serie: e.serie,
    dept: e.dept,
    user: e.userLabel,
    personnelId: e.personnelId,
  };
}

@Injectable()
export class EquipementsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(statut?: StatutEquipement) {
    const rows = await this.prisma.equipement.findMany({
      where: statut ? { statut } : undefined,
      include: { personnel: true },
      orderBy: { id: 'asc' },
    });
    return rows.map(mapEquipement);
  }

  async findOne(id: number) {
    const row = await this.prisma.equipement.findUnique({
      where: { id },
      include: { personnel: true },
    });
    if (!row) return null;
    return mapEquipement(row);
  }

  async create(dto: CreateEquipementDto) {
    const row = await this.prisma.equipement.create({
      data: {
        nom: dto.nom,
        type: dto.type,
        icon: dto.icon,
        statut: dto.statut,
        ip: dto.ip,
        serie: dto.serie,
        dept: dto.dept,
        userLabel: dto.userLabel,
        personnelId: dto.personnelId ?? null,
      },
      include: { personnel: true },
    });

    await this.prisma.activity.create({
      data: {
        type: ActivityType.ok,
        text: `Équipement <strong>${row.nom}</strong> ajouté au parc`,
        timeLabel: new Date().toLocaleTimeString('fr-FR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    });

    return mapEquipement(row);
  }

  async update(id: number, dto: UpdateEquipementDto) {
    const row = await this.prisma.equipement.update({
      where: { id },
      data: {
        nom: dto.nom,
        type: dto.type,
        icon: dto.icon,
        statut: dto.statut,
        ip: dto.ip,
        serie: dto.serie,
        dept: dto.dept,
        userLabel: dto.userLabel,
        personnelId: dto.personnelId,
      },
      include: { personnel: true },
    });
    return mapEquipement(row);
  }

  async remove(id: number) {
    await this.prisma.equipement.delete({ where: { id } });
    return { deleted: true };
  }
}
