import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    const product = this.prisma.product.create({ data: createProductDto });

    return product;
  }

  findAll() {
    return this.prisma.product.findMany();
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
}
