import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from 'src/database/prisma.service';
import { QueryProductDTO } from './dto/query-product.dto';
import { Prisma } from 'generated/prisma/browser';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    const product = this.prisma.product.create({ data: createProductDto });

    return product;
  }

  async findAll(query: QueryProductDTO) {
    const { search, category, page, limit } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {
      name: search ? { contains: search, mode: 'insensitive' } : undefined,
      category: category ? { equals: category } : undefined,
    };

    const [data, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { name: 'asc' },
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        lastPage: Math.ceil(total / limit),
      },
    };
  }

  findOne(id: number) {
    return this.prisma.product.findUnique({ where: { id: id } });
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    const updatedProduct = this.prisma.product.update({
      where: { id: id },
      data: updateProductDto,
    });

    return updatedProduct;
  }

  remove(id: number) {
    return this.prisma.product.delete({ where: { id: id } });
  }

  async getUniqueCategory() {
    const categories = await this.prisma.product.findMany({
      select: { category: true },
      distinct: ['category'],
    });
    return categories.map((c) => c.category);
  }
}
