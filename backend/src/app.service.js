import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      status: 'ok',
      service: 'realtime-kanban-api',
      transport: 'socket.io',
      frontend: 'https://realtime-kanban-iota.vercel.app',
    };
  }
}
