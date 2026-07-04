import { Injectable, NotFoundException } from '@nestjs/common';
import {
  ActivityType,
  SeverityIncident,
  StatutEquipement,
  StatutIncident,
} from '@prisma/client';
import { PrismaService } from '../../core/prisma/prisma.service';
import {
  CreateIncidentDto,
  UpdateIncidentDto,
} from './application/dto/incident.dto';

function mapIncident(i: {
  id: number;
  titre: string;
  desc: string;
  equipId: number;
  date: Date;
  severity: SeverityIncident;
  statut: StatutIncident;
  reporter: string;
}) {
  return {
    id: i.id,
    titre: i.titre,
    desc: i.desc,
    equipId: i.equipId,
    date: i.date.toISOString().slice(0, 10),
    severity: i.severity,
    statut: i.statut,
    reporter: i.reporter,
  };
}

@Injectable()
export class IncidentsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(statut?: StatutIncident) {
    const rows = await this.prisma.incident.findMany({
      where: statut ? { statut } : undefined,
      orderBy: { date: 'desc' },
    });
    return rows.map(mapIncident);
  }

  async findOne(id: number) {
    const row = await this.prisma.incident.findUnique({ where: { id } });
    if (!row) throw new NotFoundException('Incident introuvable');
    return mapIncident(row);
  }

  async create(dto: CreateIncidentDto) {
    const equip = await this.prisma.equipement.findUnique({
      where: { id: dto.equipId },
    });
    if (!equip) throw new NotFoundException('Équipement introuvable');

    const row = await this.prisma.incident.create({
      data: {
        titre: dto.titre,
        desc: dto.desc,
        equipId: dto.equipId,
        date: new Date(dto.date),
        severity: dto.severity,
        statut: dto.statut ?? StatutIncident.open,
        reporter: dto.reporter,
      },
    });

    const activityType =
      dto.severity === SeverityIncident.critical
        ? ActivityType.down
        : ActivityType.warn;

    await this.prisma.activity.create({
      data: {
        type: activityType,
        text: `<strong>${equip.nom}</strong> : ${dto.titre}`,
        timeLabel: new Date().toLocaleTimeString('fr-FR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    });

    if (dto.severity === SeverityIncident.critical) {
      await this.prisma.equipement.update({
        where: { id: dto.equipId },
        data: { statut: StatutEquipement.down },
      });
    } else if (dto.severity === SeverityIncident.warning) {
      await this.prisma.equipement.update({
        where: { id: dto.equipId },
        data: { statut: StatutEquipement.warn },
      });
    }

    return mapIncident(row);
  }

  async update(id: number, dto: UpdateIncidentDto) {
    const existing = await this.prisma.incident.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Incident introuvable');

    const row = await this.prisma.incident.update({
      where: { id },
      data: {
        titre: dto.titre,
        desc: dto.desc,
        equipId: dto.equipId,
        date: dto.date ? new Date(dto.date) : undefined,
        severity: dto.severity,
        statut: dto.statut,
        reporter: dto.reporter,
      },
    });

    if (dto.statut === StatutIncident.resolved) {
      const equip = await this.prisma.equipement.findUnique({
        where: { id: row.equipId },
      });
      if (equip) {
        await this.prisma.equipement.update({
          where: { id: row.equipId },
          data: { statut: StatutEquipement.ok },
        });
        await this.prisma.activity.create({
          data: {
            type: ActivityType.ok,
            text: `<strong>${equip.nom}</strong> : incident #${row.id} résolu`,
            timeLabel: new Date().toLocaleTimeString('fr-FR', {
              hour: '2-digit',
              minute: '2-digit',
            }),
          },
        });
      }
    }

    return mapIncident(row);
  }

  async remove(id: number) {
    await this.prisma.incident.delete({ where: { id } });
    return { deleted: true };
  }
}
