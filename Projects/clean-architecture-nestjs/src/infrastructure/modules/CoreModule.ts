import { Global, Module } from '@nestjs/common';
import {
  EventBus,
  InMemoryEventBus,
} from '../../domain/events/EventBus';
import { ConsoleNotificationService } from '../services/ConsoleNotificationService';
import { NotificationService } from '../../application/services/NotificationService';

@Global()
@Module({
  providers: [
    {
      provide: 'EventBus',
      useClass: InMemoryEventBus,
    },
    {
      provide: 'NotificationService',
      useClass: ConsoleNotificationService,
    },
  ],
  exports: ['EventBus', 'NotificationService'],
})
export class CoreModule {}
