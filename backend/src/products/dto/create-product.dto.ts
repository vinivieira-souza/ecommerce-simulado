import { Transform } from 'class-transformer';
import {
  IsNotEmpty,
  IsPositive,
  IsString,
  Length,
  Matches,
} from 'class-validator';
import { basename } from 'path';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty({ message: 'O nome não pode ser vazio.' })
  @Length(3, 100, { message: 'O nome deve ter entre 3-100 caracteres.' })
  name: string;

  @IsNotEmpty({ message: 'O preço não pode estar vazio.' })
  @IsPositive({ message: 'O preço deve ser maior que zero.' })
  price: number;

  @IsString()
  @IsNotEmpty({ message: 'A categoria não pode estar vazia.' })
  category: string;

  @IsString({ message: 'A imagem deve ser uma URL válida.' })
  @IsNotEmpty({ message: 'A imagem não pode estar vazia.' })
  @Transform(({ value }) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return typeof value === 'string' ? basename(value) : value;
  })
  @Matches(/\.(jpg|jpeg|png|webp|jfif)$/i, {
    message: 'A imagem deve ter uma extensão válida (jpg, png, webp)',
  })
  image: string;

  @IsString()
  @IsNotEmpty({ message: 'A descrição não pode estar vazia.' })
  description: string;
}
