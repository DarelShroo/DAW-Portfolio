import { DomainEvent } from './DomainEvent';

export class LowStockEvent extends DomainEvent {
  constructor(
    public readonly productId: string,
    public readonly currentStock: number,
    public readonly threshold: number,
  ) {
    super();
  }

  getEventName(): string {
    return 'product.low_stock';
  }
}
