import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { EquipementsController } from './equipements.controller';
import { EquipementsService } from './equipements.service';

@Module({
  imports: [AuthModule],
  controllers: [EquipementsController],
  providers: [EquipementsService],
  exports: [EquipementsService],
})
export class EquipementsModule {}
