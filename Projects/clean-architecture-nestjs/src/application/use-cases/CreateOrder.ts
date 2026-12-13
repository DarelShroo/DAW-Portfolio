import { Inject, Injectable } from '@nestjs/common';
import { Order } from '../../domain/entities/Order';
import { OrderItem } from '../../domain/entities/OrderItem';
import { Money } from '../../domain/value-objects/Money';
import {
  BusinessRuleViolationError,
  EntityNotFoundError,
} from '../../domain/errors/DomainError';
import { IdGenerator } from '../../shared/utils/IdGenerator';
import { CreateOrderDTO } from '../dtos/CreateOrderDTO';
import { IOrderRepository } from '../../domain/repositories/IOrderRepository';
import { IProductRepository } from '../../domain/repositories/IProductRepository';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { EventBus } from '../../domain/events/EventBus';
import { LowStockEvent } from '../../domain/events/LowStockEvent';

@Injectable()
export class CreateOrder {
  private readonly lowStockThreshold = 5;

  constructor(
    @Inject('IOrderRepository')
    private readonly orderRepository: IOrderRepository,
    @Inject('IProductRepository')
    private readonly productRepository: IProductRepository,
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
    @Inject('EventBus')
    private readonly eventBus: EventBus,
  ) {}

  async execute(dto: CreateOrderDTO): Promise<Order> {
    const user = await this.userRepository.findById(dto.userId);
    if (!user) {
      throw new EntityNotFoundError('User', dto.userId);
    }
    if (!user.isActive) {
      throw new BusinessRuleViolationError(
        'Inactive users cannot place orders',
      );
    }

    const orderItems: OrderItem[] = [];
    const lowStockEvents: LowStockEvent[] = [];

    for (const item of dto.items) {
      const product = await this.productRepository.findById(item.productId);
      if (!product) {
        throw new EntityNotFoundError('Product', item.productId);
      }
      if (product.stock < item.quantity) {
        throw new BusinessRuleViolationError(
          `Insufficient stock for product ${product.name}`,
        );
      }

      product.decreaseStock(item.quantity);
      await this.productRepository.update(product);

      if (product.stock <= this.lowStockThreshold) {
        lowStockEvents.push(
          new LowStockEvent(product.id, product.stock, this.lowStockThreshold),
        );
      }

      orderItems.push(
        new OrderItem(
          product.id,
          item.quantity,
          Money.create(product.price, 'USD'),
        ),
      );
    }

    const orderId = IdGenerator.generate();
    const order = Order.create(orderId, user.id, orderItems);
    const savedOrder = await this.orderRepository.save(order);

    for (const event of lowStockEvents) {
      await this.eventBus.publish(event);
    }

    return savedOrder;
  }
}
