import { Router } from "express";
import { createAccount, deleteAccount, getAccount, getAccounts, getAccountTypes, getOverigID } from "../db/accounts.js";
import { validateCreateAccount } from "../middleware/validation.js";

const router = Router();

router.get("/types", async (req, res) => {
  const accountTypes = await getAccountTypes();
  res.json(accountTypes);
});

router.get("/overigID", async (req, res) => {
  const overigID = await getOverigID();
  console.log("overigID");
  console.log(overigID);
  res.json(overigID);
})

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const account = await getAccount(Number(id));
  res.json(account);
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await deleteAccount(id);
  res.sendStatus(204);
});

router.get("/", async (req, res) => {
  const accounts = await getAccounts(req.query);
  res.json(accounts);
});

router.post("/", validateCreateAccount, async (req, res) => {
  const { name } = req.body;
  const account = await createAccount(name);
  res.status(201).json(account);
});

export default router;
