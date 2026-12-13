import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderController } from '../../adapters/api/controllers/OrderController';
import { OrderEntity } from '../../adapters/db/entities/OrderEntity';
import { OrderItemEntity } from '../../adapters/db/entities/OrderItemEntity';
import { TypeOrmOrderRepository } from '../../adapters/db/repositories/TypeOrmOrderRepository';
import { CreateOrder } from '../../application/use-cases/CreateOrder';
import { GetAllOrders } from '../../application/use-cases/GetAllOrders';
import { GetOrderById } from '../../application/use-cases/GetOrderById';
import { CompleteOrder } from '../../application/use-cases/CompleteOrder';
import { CancelOrder } from '../../application/use-cases/CancelOrder';
import { ProductModule } from './ProductModule';
import { UserModule } from './UserModule';
import { LowStockNotificationHandler } from '../../application/event-handlers/LowStockNotificationHandler';

@Module({
  imports: [
    TypeOrmModule.forFeature([OrderEntity, OrderItemEntity]),
    ProductModule,
    UserModule,
  ],
  controllers: [OrderController],
  providers: [
    {
      provide: 'IOrderRepository',
      useClass: TypeOrmOrderRepository,
    },
    CreateOrder,
    GetAllOrders,
    GetOrderById,
    CompleteOrder,
    CancelOrder,
    LowStockNotificationHandler,
  ],
  exports: ['IOrderRepository', TypeOrmModule],
})
export class OrderModule {}
