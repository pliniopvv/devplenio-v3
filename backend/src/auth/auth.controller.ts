import { UsersService } from 'src/users/Users.service';
import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';
import { JwtAuthGuard } from './jwt-auth.guard';
import { User } from 'src/users/User.entity';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService,
    private usersService: UsersService
  ) { }

  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Request() req) {
    return this.authService.login(req.user);
  }

  @Post('register')
  async register(@Body() model: User) {
    return this.usersService.create(model);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }

  @Get('inject')
  inject() {
    let u = new User();
    u.username = "gangss2@hotmail.com";
    u.password = "12345";
    this.usersService.create(u);
    return "Usuários administrativos injetados.";
  }

}
