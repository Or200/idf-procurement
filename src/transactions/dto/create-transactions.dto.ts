import { IsString, IsNotEmpty, IsNumber, IsBoolean } from 'class-validator';

export class CreateTransactionsDto {

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  type: string;

  @IsNumber()
  quantity: number;

  @IsNumber()
  pricePerUnit: number;

  @IsBoolean()
  hasImage: boolean

}
