import { ValidationError } from '../errors/DomainError';
import { Money } from '../value-objects/Money';

export class OrderItem {
  constructor(
    public readonly productId: string,
    public readonly quantity: number,
    public readonly unitPrice: Money,
  ) {
    if (quantity <= 0) {
      throw new ValidationError('Order item quantity must be greater than zero');
    }
  }

  getSubtotal(): Money {
    return this.unitPrice.multiply(this.quantity);
  }
}
