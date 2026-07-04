import {
  ConflictException,
  ForbiddenException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterAdminDto } from '../dto/register-admin.dto';
import {
  ADMIN_REPOSITORY,
  type AdminRepositoryPort,
} from '../ports/admin.repository.port';

@Injectable()
export class RegisterAdminUseCase {
  constructor(
    @Inject(ADMIN_REPOSITORY)
    private readonly adminRepo: AdminRepositoryPort,
    private readonly jwtService: JwtService,
  ) {}

  async execute(dto: RegisterAdminDto) {
    const count = await this.adminRepo.count();
    if (count > 0) {
      throw new ForbiddenException(
        'Un administrateur existe déjà. Utilisez la connexion.',
      );
    }

    const existing = await this.adminRepo.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('Cet email est déjà utilisé.');
    }

    const hashed = await bcrypt.hash(dto.password, 10);
    const admin = await this.adminRepo.create({
      email: dto.email,
      password: hashed,
      nom: dto.nom,
      prenom: dto.prenom,
    });

    const token = this.jwtService.sign({
      sub: admin.id,
      email: admin.email,
    });

    return {
      accessToken: token,
      admin: {
        id: admin.id,
        email: admin.email,
        nom: admin.nom,
        prenom: admin.prenom,
        fullName: admin.fullName,
        initials: admin.initials,
      },
    };
  }
}

@Injectable()
export class LoginAdminUseCase {
  constructor(
    @Inject(ADMIN_REPOSITORY)
    private readonly adminRepo: AdminRepositoryPort,
    private readonly jwtService: JwtService,
  ) {}

  async execute(dto: { email: string; password: string }) {
    const admin = await this.adminRepo.findByEmail(dto.email);
    if (!admin) {
      throw new UnauthorizedException('Email ou mot de passe incorrect.');
    }

    const valid = await bcrypt.compare(dto.password, admin.password);
    if (!valid) {
      throw new UnauthorizedException('Email ou mot de passe incorrect.');
    }

    const token = this.jwtService.sign({
      sub: admin.id,
      email: admin.email,
    });

    return {
      accessToken: token,
      admin: {
        id: admin.id,
        email: admin.email,
        nom: admin.nom,
        prenom: admin.prenom,
        fullName: admin.fullName,
        initials: admin.initials,
      },
    };
  }
}

@Injectable()
export class GetProfileUseCase {
  constructor(
    @Inject(ADMIN_REPOSITORY)
    private readonly adminRepo: AdminRepositoryPort,
  ) {}

  async execute(adminId: number) {
    const admin = await this.adminRepo.findById(adminId);
    if (!admin) {
      throw new UnauthorizedException('Administrateur introuvable.');
    }

    return {
      id: admin.id,
      email: admin.email,
      nom: admin.nom,
      prenom: admin.prenom,
      fullName: admin.fullName,
      initials: admin.initials,
    };
  }
}

@Injectable()
export class CheckSetupUseCase {
  constructor(
    @Inject(ADMIN_REPOSITORY)
    private readonly adminRepo: AdminRepositoryPort,
  ) {}

  async execute() {
    const count = await this.adminRepo.count();
    return { needsSetup: count === 0 };
  }
}

@Injectable()
export class UpdateProfileUseCase {
  constructor(
    @Inject(ADMIN_REPOSITORY)
    private readonly adminRepo: AdminRepositoryPort,
  ) {}

  async execute(adminId: number, dto: import('../dto/update-admin.dto').UpdateAdminDto) {
    const admin = await this.adminRepo.findById(adminId);
    if (!admin) throw new UnauthorizedException('Administrateur introuvable.');

    if (dto.email && dto.email !== admin.email) {
      const existing = await this.adminRepo.findByEmail(dto.email);
      if (existing) throw new ConflictException('Cet email est déjà utilisé.');
    }

    const dataToUpdate: any = { ...dto };
    if (dto.password) {
      dataToUpdate.password = await bcrypt.hash(dto.password, 10);
    }

    const updated = await this.adminRepo.update(adminId, dataToUpdate);

    return {
      id: updated.id,
      email: updated.email,
      nom: updated.nom,
      prenom: updated.prenom,
      fullName: updated.fullName,
      initials: updated.initials,
    };
  }
}
