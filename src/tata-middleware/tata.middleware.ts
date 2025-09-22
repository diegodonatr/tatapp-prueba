import { Injectable, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class TataMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    const uuid = randomUUID();
    req['requestId'] = uuid;
    console.log(req.requestId);

    next();
  }
}
