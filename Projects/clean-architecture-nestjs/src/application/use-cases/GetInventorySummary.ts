import { Inject, Injectable } from '@nestjs/common';
import { IProductRepository } from '../../domain/repositories/IProductRepository';

export interface InventorySummary {
  totalProducts: number;
  totalStock: number;
  lowStockProducts: number;
}

@Injectable()
export class GetInventorySummary {
  constructor(
    @Inject('IProductRepository')
    private readonly productRepository: IProductRepository,
  ) {}

  async execute(threshold: number = 5): Promise<InventorySummary> {
    const products = await this.productRepository.findAll();
    const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
    const lowStockProducts = products.filter(
      (product) => product.stock <= threshold,
    ).length;

    return {
      totalProducts: products.length,
      totalStock,
      lowStockProducts,
    };
  }
}
