import * as z from "zod"
import { existAccount } from "../db/accounts.js";
import { existTransactionType } from "../db/transactions.js";

export function validateCreateAccount(req, res, next) {
  const schema = z.object({
    name: z
      .string({ error: "Request must contain a name" })
      .max(42, { error: "Name may have at most 42 characters"})
  });

  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json(result.error);
  }
  next();
}

export async function validateCreateTransaction(req, res, next) {
  const schema = z.object({
    amount: z
      .number({ error: "Amount must be a number" })
      .positive({ error: "Amount must be positive" })
      .multipleOf(0.01, { error: "Amount must have at most 2 decimals" }),
    fromAccount: z.int({ error: "FromAccount must be an integer"}),
    toAccount: z.int({ error: "ToAccount must be an integer"}),
    transactionType: z.int({ error: "TransactionType must be an integer"}),
    transactionDate: z.iso.date({ error: "Date must be in YYYY-MM-DD format" }),
    description: z
      .string()
      .max(420, { error: "Description may have at most 420 characters" })
      .optional()
  });

  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json(result.error);
  }

  const { fromAccount, toAccount, transactionType } = req.body;
  if (!await existAccount(fromAccount))
    return res.status(400).json({ error: `Account with id ${fromAccount} not found`});
  if (!await existAccount(toAccount))
    return res.status(400).json({ error: `Account with id ${toAccount} not found`});
  if (!await existTransactionType(transactionType))
    return res.status(400).json({ error: `Transaction type with id ${transactionType} not found`});

  next();
}
