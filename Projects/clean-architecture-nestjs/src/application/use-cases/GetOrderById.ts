import { Inject, Injectable } from '@nestjs/common';
import { Order } from '../../domain/entities/Order';
import { IOrderRepository } from '../../domain/repositories/IOrderRepository';
import { EntityNotFoundError } from '../../domain/errors/DomainError';

@Injectable()
export class GetOrderById {
  constructor(
    @Inject('IOrderRepository')
    private readonly orderRepository: IOrderRepository,
  ) {}

  async execute(id: string): Promise<Order> {
    const order = await this.orderRepository.findById(id);
    if (!order) {
      throw new EntityNotFoundError('Order', id);
    }
    return order;
  }
}
