import { GetLowStockProducts } from '../../../../src/application/use-cases/GetLowStockProducts';
import { IProductRepository } from '../../../../src/domain/repositories/IProductRepository';
import { Product } from '../../../../src/domain/entities/Product';

describe('GetLowStockProducts Use Case', () => {
  let useCase: GetLowStockProducts;
  let repository: jest.Mocked<IProductRepository>;

  beforeEach(() => {
    repository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
    useCase = new GetLowStockProducts(repository);
  });

  it('should return products below the threshold', async () => {
    const products = [
      Product.create('1', 'Laptop', 'High performance', 1000, 3),
      Product.create('2', 'Mouse', 'Wireless mouse', 30, 10),
      Product.create('3', 'Keyboard', 'Mechanical keyboard', 80, 1),
    ];
    repository.findAll.mockResolvedValue(products);

    const result = await useCase.execute(5);

    expect(result).toHaveLength(2);
    expect(result.map((p) => p.id)).toEqual(['1', '3']);
  });
});
