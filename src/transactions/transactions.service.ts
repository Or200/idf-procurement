import { Inject, Injectable } from '@nestjs/common';
import { Transactions } from './transactions.entity';
import { readFromFile, writeToFile } from 'src/database/io-file';
import { UpdateTransactionsDto } from './dto/update-transactions.dto';


@Injectable()
export class TransactionsService {

      constructor(@Inject('TRANSACTIONS_REPOSITORY') private transactions: typeof Transactions) {}


  async createPurchase(purchaseData: any) {
    const getMoney = await readFromFile()
    let idfMoney = getMoney.currentBudget
    let totalMoneyPurchase = 0;
    purchaseData.purchases.forEach((purchase) => {
      totalMoneyPurchase += purchase.quantity * purchase.pricePerUnit
    });
     if (totalMoneyPurchase > idfMoney) {
        console.error("not enough money");
        return {erroe: "not enough money"}
    } 
     
    for (let i = 0; i < purchaseData.purchases.length; i++){
        // const isExist = await this.findByName(purchaseData.purchases[i].name)
        this.transactions.create<Transactions>(purchaseData.purchases[i]) 
    }

    console.log(idfMoney, totalMoneyPurchase);
    
    writeToFile(idfMoney-totalMoneyPurchase)
  }

  async findByName(name: string): Promise<Transactions | null> {
    return this.transactions.findOne<Transactions>({ where: { name } })
  }

  async updateUser(id: number, updated)  {
    const updateduser = await this.transactions.findByPk(id);
    if (!updateduser) {
      throw new Error('User not found');
    }
    return await updateduser.update(UpdateTransactionsDto);
  }

  async findById(id: number) {
    const user = await this.transactions.findByPk(id);
    return user;
  }


}
