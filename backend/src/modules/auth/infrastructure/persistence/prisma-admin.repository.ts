import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../core/prisma/prisma.service';
import { AdminEntity } from '../../domain/admin.entity';
import { AdminRepositoryPort } from '../../application/ports/admin.repository.port';

@Injectable()
export class PrismaAdminRepository implements AdminRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  private toEntity(row: {
    id: number;
    email: string;
    password: string;
    nom: string;
    prenom: string;
    createdAt: Date;
  }): AdminEntity {
    return new AdminEntity(
      row.id,
      row.email,
      row.password,
      row.nom,
      row.prenom,
      row.createdAt,
    );
  }

  async findByEmail(email: string): Promise<AdminEntity | null> {
    const row = await this.prisma.admin.findUnique({ where: { email } });
    return row ? this.toEntity(row) : null;
  }

  async findById(id: number): Promise<AdminEntity | null> {
    const row = await this.prisma.admin.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async count(): Promise<number> {
    return this.prisma.admin.count();
  }

  async create(data: {
    email: string;
    password: string;
    nom: string;
    prenom: string;
  }): Promise<AdminEntity> {
    const row = await this.prisma.admin.create({ data });
    return this.toEntity(row);
  }

  async update(id: number, data: Partial<{ email: string; password: string; nom: string; prenom: string }>): Promise<AdminEntity> {
    const row = await this.prisma.admin.update({
      where: { id },
      data,
    });
    return this.toEntity(row);
  }
}
