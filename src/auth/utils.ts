import { BadRequestException } from '@nestjs/common';
import { Request } from 'express';

export function ensureOwnership(req: Request, id: number) {
  if (req.user?.id !== id) {
    throw new BadRequestException('Not allowed');
  }
}
