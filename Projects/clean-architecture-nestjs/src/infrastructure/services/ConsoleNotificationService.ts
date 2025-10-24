import { Injectable, Logger } from '@nestjs/common';
import { NotificationService } from '../../application/services/NotificationService';

@Injectable()
export class ConsoleNotificationService implements NotificationService {
  private readonly logger = new Logger(ConsoleNotificationService.name);

  async notifyLowStock(
    productId: string,
    currentStock: number,
    threshold: number,
  ): Promise<void> {
    this.logger.warn(
      `Product ${productId} is low on stock (${currentStock} remaining, threshold ${threshold})`,
    );
  }
}
