import { Module } from '@nestjs/common';
import { TransactionsController } from './transactions.controller';
import { TransactionsService } from './transactions.service';
import { TransactionsProviders } from './transactions.providers';
// import { Transactions } from './transactions.entity';

@Module({
  controllers: [TransactionsController],
  providers: [TransactionsService,
    ...TransactionsProviders
  ],
  exports: []
})
export class TransactionsModule {}
