export interface NotificationService {
  notifyLowStock(
    productId: string,
    currentStock: number,
    threshold: number,
  ): Promise<void>;
}
