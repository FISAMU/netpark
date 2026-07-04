import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { StatutEquipement } from '@prisma/client';
import { JwtAuthGuard } from '../auth/presentation/jwt-auth.guard';
import {
  CreateEquipementDto,
  UpdateEquipementDto,
} from './application/dto/equipement.dto';
import { EquipementsService } from './equipements.service';

@Controller('equipements')
@UseGuards(JwtAuthGuard)
export class EquipementsController {
  constructor(private readonly service: EquipementsService) {}

  @Get()
  findAll(@Query('statut') statut?: StatutEquipement) {
    return this.service.findAll(statut);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateEquipementDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEquipementDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
