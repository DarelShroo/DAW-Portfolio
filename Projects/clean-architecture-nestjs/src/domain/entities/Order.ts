import { ValidationError } from '../errors/DomainError';
import { Money } from '../value-objects/Money';
import { OrderItem } from './OrderItem';

export enum OrderStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export class Order {
  private readonly items: OrderItem[];

  constructor(
    public readonly id: string,
    public readonly userId: string,
    items: OrderItem[],
    public status: OrderStatus,
    public readonly createdAt: Date,
    public updatedAt: Date,
  ) {
    if (!userId) {
      throw new ValidationError('Order must be associated with a user');
    }
    if (!items || items.length === 0) {
      throw new ValidationError('Order must contain at least one item');
    }
    this.items = items;
  }

  static create(id: string, userId: string, items: OrderItem[]): Order {
    const now = new Date();
    return new Order(id, userId, items, OrderStatus.PENDING, now, now);
  }

  getItems(): OrderItem[] {
    return [...this.items];
  }

  getTotal(): Money {
    const currency = this.items[0].unitPrice.getCurrency();
    return this.items.reduce(
      (total, item) => total.add(item.getSubtotal()),
      Money.zero(currency),
    );
  }

  markCompleted(): void {
    this.status = OrderStatus.COMPLETED;
    this.updatedAt = new Date();
  }

  cancel(): void {
    this.status = OrderStatus.CANCELLED;
    this.updatedAt = new Date();
  }
}
