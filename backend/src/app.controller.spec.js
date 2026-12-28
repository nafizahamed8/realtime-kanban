import { Test } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let app;

  beforeAll(async () => {
    app = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();
  });

  describe('getHello', () => {
    it('should return API health status JSON', () => {
      const appController = app.get(AppController);
      expect(appController.getHello()).toEqual({
        status: 'ok',
        service: 'realtime-kanban-api',
        transport: 'socket.io',
        frontend: 'https://realtime-kanban-iota.vercel.app',
      });
    });
  });
});
