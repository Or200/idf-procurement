import { CreateTransactionsDto } from "./create-transactions.dto" 
import{PartialType} from "@nestjs/mapped-types"

export class UpdateTransactionsDto extends PartialType(CreateTransactionsDto) {}