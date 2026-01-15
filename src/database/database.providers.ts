
import { Sequelize } from 'sequelize-typescript';
import { Transactions } from 'src/transactions/transactions.entity';

export const databaseProviders = [
  {
    provide: 'SEQUELIZE',
    useFactory: async () => {
      const sequelize = new Sequelize({
        dialect: 'mysql',
        host: 'localhost',
        port: 3306,
        username: 'root',
        password: '123456',
        database: 'mydb',
      });
      sequelize.addModels([Transactions]);
      await sequelize.sync();
      return sequelize;
    },
  },
];
