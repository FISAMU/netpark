import { Body, Controller, Get, Post, Patch, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { RegisterAdminDto } from '../application/dto/register-admin.dto';
import { LoginAdminDto } from '../application/dto/login-admin.dto';
import {
  CheckSetupUseCase,
  GetProfileUseCase,
  LoginAdminUseCase,
  RegisterAdminUseCase,
  UpdateProfileUseCase,
} from '../application/use-cases/auth.use-cases';
import { JwtAuthGuard } from './jwt-auth.guard';
import { UpdateAdminDto } from '../application/dto/update-admin.dto';

interface AuthRequest extends Request {
  user: { id: number; email: string };
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly registerAdmin: RegisterAdminUseCase,
    private readonly loginAdmin: LoginAdminUseCase,
    private readonly getProfile: GetProfileUseCase,
    private readonly checkSetup: CheckSetupUseCase,
    private readonly updateProfile: UpdateProfileUseCase,
  ) {}

  @Get('setup')
  checkSetupStatus() {
    return this.checkSetup.execute();
  }

  @Post('register')
  register(@Body() dto: RegisterAdminDto) {
    return this.registerAdmin.execute(dto);
  }

  @Post('login')
  login(@Body() dto: LoginAdminDto) {
    return this.loginAdmin.execute(dto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  me(@Req() req: AuthRequest) {
    return this.getProfile.execute(req.user.id);
  }

  @Post('me')
  @UseGuards(JwtAuthGuard)
  updateMePost(@Req() req: AuthRequest, @Body() dto: UpdateAdminDto) {
    // using POST since sometimes fetch PATCH is problematic, or we can add PATCH. Let's add PATCH.
    return this.updateProfile.execute(req.user.id, dto);
  }

  @Patch('me')
  @UseGuards(JwtAuthGuard)
  updateMe(@Req() req: AuthRequest, @Body() dto: UpdateAdminDto) {
    return this.updateProfile.execute(req.user.id, dto);
  }
}
