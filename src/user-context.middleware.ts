import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class UserContextMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    req.user = {
      userId: Number(req.headers['x-user-id']),
      organizationId: Number(req.headers['x-org-id']),
      role: req.headers['x-role'], // ADMIN | MEMBER
    };
    next();
  }
}
