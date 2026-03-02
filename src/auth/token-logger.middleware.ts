import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class TokenLoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers['authorization'];

    if (authHeader) {
      const token = authHeader.split(' ')[1];
      console.log(`[Token] here: ${token?.slice(0, 10)}...`);
    } else {
      console.log(`No [Token] here — ${req.method} ${req.url}`);
    }

    next();
  }
}
