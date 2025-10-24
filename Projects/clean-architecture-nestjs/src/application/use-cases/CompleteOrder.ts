import { Inject, Injectable } from '@nestjs/common';
import { IOrderRepository } from '../../domain/repositories/IOrderRepository';
import { EntityNotFoundError } from '../../domain/errors/DomainError';
import { OrderStatus } from '../../domain/entities/Order';

@Injectable()
export class CompleteOrder {
  constructor(
    @Inject('IOrderRepository')
    private readonly orderRepository: IOrderRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const order = await this.orderRepository.findById(id);
    if (!order) {
      throw new EntityNotFoundError('Order', id);
    }
    order.markCompleted();
    await this.orderRepository.updateStatus(order.id, OrderStatus.COMPLETED);
  }
}
