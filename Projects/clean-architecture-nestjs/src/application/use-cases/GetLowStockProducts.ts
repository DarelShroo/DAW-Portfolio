import { Inject, Injectable } from '@nestjs/common';
import { Product } from '../../domain/entities/Product';
import { IProductRepository } from '../../domain/repositories/IProductRepository';

@Injectable()
export class GetLowStockProducts {
  constructor(
    @Inject('IProductRepository')
    private readonly productRepository: IProductRepository,
  ) {}

  async execute(threshold: number): Promise<Product[]> {
    const products = await this.productRepository.findAll();
    return products.filter((product) => product.stock <= threshold);
  }
}
