import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateOrder } from '../../../application/use-cases/CreateOrder';
import { GetAllOrders } from '../../../application/use-cases/GetAllOrders';
import { GetOrderById } from '../../../application/use-cases/GetOrderById';
import { CompleteOrder } from '../../../application/use-cases/CompleteOrder';
import { CancelOrder } from '../../../application/use-cases/CancelOrder';
import { CreateOrderDTO } from '../../../application/dtos/CreateOrderDTO';
import { OrderResponseDTO } from '../../../application/dtos/OrderResponseDTO';
import { DomainError } from '../../../domain/errors/DomainError';

@Controller('orders')
export class OrderController {
  constructor(
    private readonly createOrder: CreateOrder,
    private readonly getAllOrders: GetAllOrders,
    private readonly getOrderById: GetOrderById,
    private readonly completeOrder: CompleteOrder,
    private readonly cancelOrder: CancelOrder,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateOrderDTO): Promise<OrderResponseDTO> {
    try {
      const order = await this.createOrder.execute(dto);
      return OrderResponseDTO.fromDomain(order);
    } catch (error) {
      this.handleError(error);
    }
  }

  @Get()
  async findAll(): Promise<OrderResponseDTO[]> {
    try {
      const orders = await this.getAllOrders.execute();
      return orders.map((order) => OrderResponseDTO.fromDomain(order));
    } catch (error) {
      this.handleError(error);
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<OrderResponseDTO> {
    try {
      const order = await this.getOrderById.execute(id);
      return OrderResponseDTO.fromDomain(order);
    } catch (error) {
      this.handleError(error);
    }
  }

  @Patch(':id/complete')
  @HttpCode(HttpStatus.NO_CONTENT)
  async complete(@Param('id') id: string): Promise<void> {
    try {
      await this.completeOrder.execute(id);
    } catch (error) {
      this.handleError(error);
    }
  }

  @Patch(':id/cancel')
  @HttpCode(HttpStatus.NO_CONTENT)
  async cancel(@Param('id') id: string): Promise<void> {
    try {
      await this.cancelOrder.execute(id);
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: any): never {
    if (error instanceof DomainError) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
    throw new HttpException(
      'Internal server error',
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
}
