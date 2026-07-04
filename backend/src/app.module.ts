import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { EquipementsModule } from './modules/equipements/equipements.module';
import { PersonnelModule } from './modules/personnel/personnel.module';
import { IncidentsModule } from './modules/incidents/incidents.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    EquipementsModule,
    PersonnelModule,
    IncidentsModule,
    DashboardModule,
  ],
})
export class AppModule {}
