import { Order, OrderStatus } from '../../../domain/entities/Order';
import { OrderItem } from '../../../domain/entities/OrderItem';
import { Money } from '../../../domain/value-objects/Money';
import { OrderEntity } from '../entities/OrderEntity';
import { OrderItemEntity } from '../entities/OrderItemEntity';

export class OrderMapper {
  static toDomain(entity: OrderEntity): Order {
    const items = (entity.items ?? []).map(
      (item) =>
        new OrderItem(
          item.productId,
          item.quantity,
          Money.create(Number(item.unitPrice), item.currency),
        ),
    );

    return new Order(
      entity.id,
      entity.userId,
      items,
      entity.status as OrderStatus,
      entity.createdAt,
      entity.updatedAt,
    );
  }

  static toEntity(order: Order): OrderEntity {
    const entity = new OrderEntity();
    entity.id = order.id;
    entity.userId = order.userId;
    entity.status = order.status;
    entity.createdAt = order.createdAt;
    entity.updatedAt = order.updatedAt;

    const total = order.getTotal();
    entity.totalAmount = total.getAmount();
    entity.currency = total.getCurrency();

    entity.items = order.getItems().map((item) => {
      const itemEntity = new OrderItemEntity();
      itemEntity.productId = item.productId;
      itemEntity.quantity = item.quantity;
      itemEntity.unitPrice = item.unitPrice.getAmount();
      itemEntity.currency = item.unitPrice.getCurrency();
      itemEntity.subtotal = item.getSubtotal().getAmount();
      itemEntity.orderId = order.id;
      itemEntity.order = entity;
      return itemEntity;
    });

    return entity;
  }

  static toDomainArray(entities: OrderEntity[]): Order[] {
    return entities.map((entity) => this.toDomain(entity));
  }
}
