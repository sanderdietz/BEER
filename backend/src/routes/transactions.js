import { Router } from "express";
import { createTransaction, getTransactions, getTransactionTypeID, getTransactionTypes } from "../db/transactions.js";
import { validateCreateTransaction } from "../middleware/validation.js";

const router = Router();

router.get("/types/:transactionType", async (req, res) => {
  const { transactionType } = req.params;
  const transactionTypeID = await getTransactionTypeID(transactionType);
  res.json(transactionTypeID);
});

router.get("/types", async (req, res) => {
  const transactionTypes = await getTransactionTypes();
  res.json(transactionTypes);
});

router.get("/", async (req, res) => {
  const transactions = await getTransactions();
  res.json(transactions);
});

router.post("/", validateCreateTransaction, async (req, res) => {
  const transaction = await createTransaction(req.body);
  res.status(201).json(transaction);
});

export default router;
