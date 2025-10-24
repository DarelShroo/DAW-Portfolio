import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IOrderRepository } from '../../../domain/repositories/IOrderRepository';
import { Order, OrderStatus } from '../../../domain/entities/Order';
import { OrderEntity } from '../entities/OrderEntity';
import { OrderMapper } from '../mappers/OrderMapper';

@Injectable()
export class TypeOrmOrderRepository implements IOrderRepository {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly repository: Repository<OrderEntity>,
  ) {}

  async save(order: Order): Promise<Order> {
    const entity = OrderMapper.toEntity(order);
    const saved = await this.repository.save(entity);
    return OrderMapper.toDomain(saved);
  }

  async findById(id: string): Promise<Order | null> {
    const entity = await this.repository.findOne({
      where: { id },
      relations: ['items'],
    });
    return entity ? OrderMapper.toDomain(entity) : null;
  }

  async findAll(): Promise<Order[]> {
    const entities = await this.repository.find({
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });
    return OrderMapper.toDomainArray(entities);
  }

  async updateStatus(id: string, status: OrderStatus): Promise<void> {
    await this.repository.update(id, { status });
  }
}
