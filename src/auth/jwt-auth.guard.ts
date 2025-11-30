import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ExecutionContext } from '@nestjs/common';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  getRequest(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();

    const cookieToken = request.cookies?.access_token;

    if (cookieToken) {
      request.headers.authorization = `Bearer ${cookieToken}`;
    }

    return request;
  }
}
