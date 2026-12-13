import { GetInventorySummary } from '../../../../src/application/use-cases/GetInventorySummary';
import { IProductRepository } from '../../../../src/domain/repositories/IProductRepository';
import { Product } from '../../../../src/domain/entities/Product';

describe('GetInventorySummary Use Case', () => {
  let useCase: GetInventorySummary;
  let repository: jest.Mocked<IProductRepository>;

  beforeEach(() => {
    repository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
    useCase = new GetInventorySummary(repository);
  });

  it('should compute aggregated inventory metrics', async () => {
    const products = [
      Product.create('1', 'Laptop', 'High performance', 1000, 3),
      Product.create('2', 'Mouse', 'Wireless mouse', 30, 10),
    ];
    repository.findAll.mockResolvedValue(products);

    const summary = await useCase.execute(5);

    expect(summary.totalProducts).toBe(2);
    expect(summary.totalStock).toBe(13);
    expect(summary.lowStockProducts).toBe(1);
  });
});
