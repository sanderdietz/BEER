import { pool } from "./pool.js"
import { ApiError } from "../middleware/errors.js";

export async function createTransaction({ amount, fromAccount, toAccount, transactionType, transactionDate, description }) {
  const [res] = await pool.execute(
    `
    INSERT INTO transactions (amount, from_account_id, to_account_id, transaction_type_id, transaction_date, description)
    VALUES (?, ?, ?, ?, ?, ?);
    `,
    [amount, fromAccount, toAccount, transactionType, transactionDate, description]
  );
  return getTransaction(res.insertId);
}

export async function getTransaction(id) {
  const [rows] = await pool.execute(
    `
    SELECT transactions.id, amount, from_account.name AS from_account, to_account.name AS to_account, transaction_type, transaction_date, description
    FROM transactions
    LEFT JOIN accounts from_account
    ON transactions.from_account_id = from_account.id
    LEFT JOIN accounts to_account
    ON transactions.to_account_id = to_account.id
    LEFT JOIN transaction_types
    ON transaction_type_id = transaction_types.id
    WHERE transactions.id = ?;
    `,
    [id]
  );
  if (rows.length === 0) {
    throw new ApiError(404, `Transaction with id ${id} not found`);
  }
  return rows[0];
}

export async function existTransactionType(id) {
  const [rows] = await pool.execute(
    `
    SELECT COUNT(id)
    AS value
    FROM transaction_types
    WHERE id = ?;
    `,
    [id]
  );
  return rows[0]["value"];
}

export async function getTransactions() {
  const [rows] = await pool.execute(
    `
    SELECT transactions.id, amount, from_account.name AS from_account, to_account.name AS to_account, transaction_type, transaction_date, description
    FROM transactions
    LEFT JOIN accounts from_account
    ON transactions.from_account_id = from_account.id
    LEFT JOIN accounts to_account
    ON transactions.to_account_id = to_account.id
    LEFT JOIN transaction_types
    ON transaction_type_id = transaction_types.id;
    `
  );
  if (rows.length === 0) {
    throw new ApiError(404, "No transactions found");
  }
  return rows;
}

export async function getTransactionTypeID(transactionType) {
  const [rows] = await pool.execute(
    `
    SELECT id FROM transaction_types
    WHERE transaction_type = ?
    `,
    [transactionType]
  );
  if (rows.length === 0) {
    throw new ApiError(404, `No ${transactionType} transaction type found`);
  }
  return rows[0]["id"];
}

export async function getTransactionTypes() {
  const [rows] = await pool.execute(
    `
    SELECT * FROM transaction_types;
    `
  );
  if (rows.length === 0) {
    throw new ApiError(404, "No transaction types found");
  }
  return Object.fromEntries(rows.map(item => [item.id, item.transaction_type]));
}
