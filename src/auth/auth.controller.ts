import type { Response, Request } from 'express';
import { Req, Res, Post, Body, UseGuards, Controller } from '@nestjs/common';
import { ResetPasswordDto } from 'src/auth/dto/reset-password.dto';
import { LoginUserDto } from 'src/auth/dto/login-user.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { AuthService } from 'src/auth/auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Res() res: Response, @Body() body: LoginUserDto) {
    const user = await this.authService.validateUser(body.email, body.password);

    if (!user) return res.send({ message: 'Invalid credentials' });

    const accessToken = await this.authService.login(user);

    res.cookie('access_token', accessToken, {
      secure: true,
      httpOnly: true,
      sameSite: 'none',
      maxAge: 1000 * 60 * 60,
    });

    return res.send({ success: true, accessToken });
  }

  @UseGuards(JwtAuthGuard)
  @Post('password-reset')
  async passwordReset(@Req() req: Request, @Body() body: ResetPasswordDto) {
    return this.authService.resetPassword({
      user: req.user!,
      newPassword: body.newPassword,
      prevPassword: body.prevPassword,
    });
  }
}
