import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/presentation/jwt-auth.guard';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
@UseGuards(JwtAuthGuard)
export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  @Get('stats')
  getStats() {
    return this.service.getStats();
  }

  @Get('donut')
  getDonut() {
    return this.service.getDonutData();
  }

  @Get('activity')
  getActivity(@Query('limit') limit?: string) {
    return this.service.getActivity(limit ? parseInt(limit, 10) : 10);
  }

  @Get('monthly-incidents')
  getMonthlyIncidents(@Query('year') year?: string) {
    return this.service.getMonthlyIncidents(
      year ? parseInt(year, 10) : undefined,
    );
  }

  @Get('health')
  getHealth() {
    return this.service.getHealth();
  }
}
