/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ProductMapper } from '../mappers/product.mapper';

@Injectable()
export class ProductsInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        if (data?.data && Array.isArray(data.data)) {
          return {
            ...data,
            data: ProductMapper.toDtoList(data),
          };
        }

        if (Array.isArray(data)) {
          return ProductMapper.toDtoList(data);
        }

        if (data && typeof data === 'object') {
          return ProductMapper.toDto(data);
        }

        return data;
      }),
    );
  }
}
