import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getApp() {
    return { status: 'ok', message: 'Users API is running...' };
  }
}
