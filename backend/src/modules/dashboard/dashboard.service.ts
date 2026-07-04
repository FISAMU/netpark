import { Injectable } from '@nestjs/common';
import { StatutEquipement, StatutIncident } from '@prisma/client';
import { PrismaService } from '../../core/prisma/prisma.service';

const DONUT_COLORS: Record<string, string> = {
  Laptop: '#00C2FF',
  Desktop: '#0080FF',
  Imprimante: '#00E676',
  Switch: '#FFB300',
  Routeur: '#FFB300',
  Serveur: '#FF3D57',
  Tablette: '#7C4DFF',
  Réseau: '#FFB300',
};

const TYPE_GROUPS: Record<string, string> = {
  Laptop: 'Laptops',
  Desktop: 'Desktops',
  Imprimante: 'Imprimantes',
  Switch: 'Réseau',
  Routeur: 'Réseau',
  Serveur: 'Serveurs',
  Tablette: 'Tablettes',
};

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getStats() {
    const [total, ok, warn, down, openIncidents] = await Promise.all([
      this.prisma.equipement.count(),
      this.prisma.equipement.count({ where: { statut: StatutEquipement.ok } }),
      this.prisma.equipement.count({
        where: { statut: StatutEquipement.warn },
      }),
      this.prisma.equipement.count({
        where: { statut: StatutEquipement.down },
      }),
      this.prisma.incident.count({ where: { statut: StatutIncident.open } }),
    ]);

    const okPercent = total > 0 ? Math.round((ok / total) * 100) : 0;
    const warnPercent = total > 0 ? Math.round((warn / total) * 1000) / 10 : 0;

    return {
      total,
      ok,
      warn,
      down,
      openIncidents,
      okPercent,
      warnPercent,
    };
  }

  async getDonutData() {
    const equipements = await this.prisma.equipement.findMany({
      select: { type: true },
    });

    const groups = new Map<string, number>();
    for (const e of equipements) {
      const label = TYPE_GROUPS[e.type] || e.type;
      groups.set(label, (groups.get(label) || 0) + 1);
    }

    return Array.from(groups.entries()).map(([label, count]) => ({
      label,
      count,
      color: DONUT_COLORS[label] || '#00C2FF',
    }));
  }

  async getActivity(limit = 10) {
    const rows = await this.prisma.activity.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
    return rows.map((a) => ({
      type: a.type,
      text: a.text,
      time: a.timeLabel,
    }));
  }

  async getMonthlyIncidents(year?: number) {
    const targetYear = year ?? new Date().getFullYear();
    const incidents = await this.prisma.incident.findMany({
      where: {
        date: {
          gte: new Date(`${targetYear}-01-01`),
          lte: new Date(`${targetYear}-12-31`),
        },
      },
      select: { date: true },
    });

    const months = [
      'Jan',
      'Fév',
      'Mar',
      'Avr',
      'Mai',
      'Jui',
      'Jui',
      'Aoû',
      'Sep',
      'Oct',
      'Nov',
      'Déc',
    ];
    const data = new Array(12).fill(0);

    for (const inc of incidents) {
      data[inc.date.getMonth()]++;
    }

    return { year: targetYear, months, data };
  }

  async getHealth() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { database: 'online', status: 'connected' };
    } catch {
      return { database: 'offline', status: 'disconnected' };
    }
  }
}
