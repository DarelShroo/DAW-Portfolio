import { CreateOrder } from '../../../../src/application/use-cases/CreateOrder';
import { IOrderRepository } from '../../../../src/domain/repositories/IOrderRepository';
import { IProductRepository } from '../../../../src/domain/repositories/IProductRepository';
import { IUserRepository } from '../../../../src/domain/repositories/IUserRepository';
import { CreateOrderDTO } from '../../../../src/application/dtos/CreateOrderDTO';
import { Product } from '../../../../src/domain/entities/Product';
import { User } from '../../../../src/domain/entities/User';
import { EventBus } from '../../../../src/domain/events/EventBus';
import { Order, OrderStatus } from '../../../../src/domain/entities/Order';
import { OrderItem } from '../../../../src/domain/entities/OrderItem';
import { Money } from '../../../../src/domain/value-objects/Money';
import { IdGenerator } from '../../../../src/shared/utils/IdGenerator';
import { LowStockEvent } from '../../../../src/domain/events/LowStockEvent';

jest.mock('../../../../src/shared/utils/IdGenerator');

describe('CreateOrder Use Case', () => {
  let createOrder: CreateOrder;
  let orderRepository: jest.Mocked<IOrderRepository>;
  let productRepository: jest.Mocked<IProductRepository>;
  let userRepository: jest.Mocked<IUserRepository>;
  let eventBus: jest.Mocked<EventBus>;

  beforeEach(() => {
    orderRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      updateStatus: jest.fn(),
    };

    productRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    userRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findByEmail: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    eventBus = {
      publish: jest.fn(),
      subscribe: jest.fn(),
    } as unknown as jest.Mocked<EventBus>;

    (IdGenerator.generate as jest.Mock).mockReturnValue('order-1');

    createOrder = new CreateOrder(
      orderRepository,
      productRepository,
      userRepository,
      eventBus,
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create an order and decrease stock', async () => {
    const dto: CreateOrderDTO = {
      userId: 'user-1',
      items: [
        {
          productId: 'product-1',
          quantity: 2,
        },
      ],
    };

    const product = Product.create(
      'product-1',
      'Laptop',
      'High-end laptop',
      1500,
      6,
    );
    const user = User.create('user-1', 'John Doe', 'john@example.com');

    productRepository.findById.mockResolvedValue(product);
    productRepository.update.mockImplementation(async () => product);
    userRepository.findById.mockResolvedValue(user);

    const savedOrder = new Order(
      'order-1',
      user.id,
      [new OrderItem(product.id, 2, Money.create(1500, 'USD'))],
      OrderStatus.PENDING,
      new Date(),
      new Date(),
    );
    orderRepository.save.mockResolvedValue(savedOrder);

    const result = await createOrder.execute(dto);

    expect(orderRepository.save).toHaveBeenCalled();
    expect(productRepository.update).toHaveBeenCalledWith(product);
    expect(product.stock).toBe(4);
    expect(result.id).toBe('order-1');
    expect(eventBus.publish).toHaveBeenCalledWith(
      expect.any(LowStockEvent),
    );
  });

  it('should throw when stock is insufficient', async () => {
    const dto: CreateOrderDTO = {
      userId: 'user-1',
      items: [
        {
          productId: 'product-1',
          quantity: 10,
        },
      ],
    };

    const product = Product.create(
      'product-1',
      'Laptop',
      'High-end laptop',
      1500,
      3,
    );
    const user = User.create('user-1', 'John Doe', 'john@example.com');

    productRepository.findById.mockResolvedValue(product);
    userRepository.findById.mockResolvedValue(user);

    await expect(createOrder.execute(dto)).rejects.toThrow(
      'Insufficient stock for product Laptop',
    );
    expect(orderRepository.save).not.toHaveBeenCalled();
  });

  it('should prevent inactive users from ordering', async () => {
    const dto: CreateOrderDTO = {
      userId: 'user-1',
      items: [
        {
          productId: 'product-1',
          quantity: 1,
        },
      ],
    };

    const product = Product.create(
      'product-1',
      'Laptop',
      'High-end laptop',
      1500,
      10,
    );
    const user = User.create('user-1', 'John Doe', 'john@example.com');
    user.deactivate();

    productRepository.findById.mockResolvedValue(product);
    userRepository.findById.mockResolvedValue(user);

    await expect(createOrder.execute(dto)).rejects.toThrow(
      'Inactive users cannot place orders',
    );
    expect(productRepository.update).not.toHaveBeenCalled();
  });
});
