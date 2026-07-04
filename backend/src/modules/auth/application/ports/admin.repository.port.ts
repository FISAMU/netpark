import { AdminEntity } from '../../domain/admin.entity';

export interface AdminRepositoryPort {
  findByEmail(email: string): Promise<AdminEntity | null>;
  findById(id: number): Promise<AdminEntity | null>;
  count(): Promise<number>;
  create(data: {
    email: string;
    password: string;
    nom: string;
    prenom: string;
  }): Promise<AdminEntity>;
  update(id: number, data: Partial<{ email: string; password: string; nom: string; prenom: string }>): Promise<AdminEntity>;
}

export const ADMIN_REPOSITORY = Symbol('ADMIN_REPOSITORY');
