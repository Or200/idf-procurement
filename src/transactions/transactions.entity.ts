import { Table, Column, Model, AllowNull } from 'sequelize-typescript';


@Table
export class Transactions extends Model {

  @Column
  name: string;

  @Column
  type: string;

  @Column
  quantity: number;

  @Column
  pricePerUnit: number;
  
  @Column
  hasImage: boolean;

}
