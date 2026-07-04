import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ADMIN_REPOSITORY } from './application/ports/admin.repository.port';
import {
  CheckSetupUseCase,
  GetProfileUseCase,
  LoginAdminUseCase,
  RegisterAdminUseCase,
  UpdateProfileUseCase,
} from './application/use-cases/auth.use-cases';
import { PrismaAdminRepository } from './infrastructure/persistence/prisma-admin.repository';
import { JwtStrategy } from './infrastructure/strategies/jwt.strategy';
import { AuthController } from './presentation/auth.controller';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET') || 'default-secret',
        signOptions: {
          expiresIn: '7d' as const,
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    JwtStrategy,
    RegisterAdminUseCase,
    LoginAdminUseCase,
    GetProfileUseCase,
    CheckSetupUseCase,
    UpdateProfileUseCase,
    {
      provide: ADMIN_REPOSITORY,
      useClass: PrismaAdminRepository,
    },
  ],
  exports: [JwtModule, PassportModule],
})
export class AuthModule {}
