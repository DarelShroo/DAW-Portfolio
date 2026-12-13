import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { EventBus, EventHandler } from '../../domain/events/EventBus';
import { LowStockEvent } from '../../domain/events/LowStockEvent';
import { NotificationService } from '../services/NotificationService';

@Injectable()
export class LowStockNotificationHandler
  implements EventHandler<LowStockEvent>, OnModuleInit
{
  constructor(
    @Inject('EventBus')
    private readonly eventBus: EventBus,
    @Inject('NotificationService')
    private readonly notificationService: NotificationService,
  ) {}

  onModuleInit(): void {
    this.eventBus.subscribe(this.supports(), this);
  }

  supports(): string {
    return 'product.low_stock';
  }

  async handle(event: LowStockEvent): Promise<void> {
    await this.notificationService.notifyLowStock(
      event.productId,
      event.currentStock,
      event.threshold,
    );
  }
}
