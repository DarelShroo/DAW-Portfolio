import { Order } from '../../domain/entities/Order';

export class OrderResponseDTO {
  id: string;
  userId: string;
  status: string;
  total: { amount: number; currency: string };
  createdAt: Date;
  updatedAt: Date;
  items: Array<{
    productId: string;
    quantity: number;
    unitPrice: { amount: number; currency: string };
    subtotal: { amount: number; currency: string };
  }>;

  static fromDomain(order: Order): OrderResponseDTO {
    const dto = new OrderResponseDTO();
    dto.id = order.id;
    dto.userId = order.userId;
    dto.status = order.status;
    dto.createdAt = order.createdAt;
    dto.updatedAt = order.updatedAt;
    const total = order.getTotal();
    dto.total = {
      amount: total.getAmount(),
      currency: total.getCurrency(),
    };
    dto.items = order.getItems().map((item) => {
      const subtotal = item.getSubtotal();
      return {
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: {
          amount: item.unitPrice.getAmount(),
          currency: item.unitPrice.getCurrency(),
        },
        subtotal: {
          amount: subtotal.getAmount(),
          currency: subtotal.getCurrency(),
        },
      };
    });
    return dto;
  }
}
