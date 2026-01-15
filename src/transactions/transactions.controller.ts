import { Body, Controller, Post } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionsDto } from './dto/create-transactions.dto';

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Post('purchase') // POST /transactions/purchase
  async makePurchase(@Body() createTransactionsDto: CreateTransactionsDto) {
    return this.transactionsService.createPurchase(createTransactionsDto);
  }
}
