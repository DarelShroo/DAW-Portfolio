import { IsUUID, IsPositive } from 'class-validator';

export class CreateOrderItemDTO {
  @IsUUID()
  productId: string;

  @IsPositive()
  quantity: number;
}
