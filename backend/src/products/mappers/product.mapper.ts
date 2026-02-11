import { Product } from 'generated/prisma/client';

export class ProductMapper {
  static toDto(product: Product) {
    const baseUrl = process.env.APP_URL || 'http://localhost:3000';

    return {
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image ? `${baseUrl}/uploads/${product.image}` : null,
      description: product.description,
    };
  }

  static toDtoList(products: Product[]) {
    return products.map((product) => this.toDto(product));
  }
}
