import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(express.json());
app.use(cors());

const saveExpense = (expenses) => {
  fs.writeFileSync("expenses.json", JSON.stringify(expenses, null, 2));
};

const seeExpenses = () => {
  const allExpenses = fs.readFileSync("expenses.json", "utf-8");
  const data = JSON.parse(allExpenses);
  return data;
};

app.get("/", (req, res) => {
  res.send("server is working");
});

app.get("/expenses", (req, res) => {
  const expenses = seeExpenses();
  return res.status(200).json(expenses);
});

app.get("/expenses/:id", (req, res) => {
  const id = Number(req.params.id);
  const expenses = seeExpenses();
  const expenseId = expenses.find((expense) => {
    if (expense.id === id) {
      return res.json(expense);
    } else {
      res.status(404).send("bhgu bna");
    }
  });
  res.json(expenseId);
});

app.post("/expenses", (req, response) => {
  const newExpenseData = req.body;
  const expense = seeExpenses();

  const newId = expense[expense.length - 1].id + 1;
  expense.push({ ...newExpenseData, id: newId });
  fs.writeFileSync("expenses.json", JSON.stringify(expense, null, 2));
  return response.status(201).json(expense);
});

app.put("/expenses/:id", (req, res) => {
  const expenses = seeExpenses();
  const id = Number(req.params.id);
  const { amount } = req.body;

  if (!amount) {
    res.status(404).send("boldgue");
  }

  const expense = expenses.find((expense) => expense.id === id);

  if (!expense) {
    res.status(404).send(bodgue);
  }

  expense.amount = amount;
  return res.json(expense);
});

app.delete("/expenses/:id", (req, response) => {
  const expenses = seeExpenses();
  const id = Number(req.params.id);
  const newExpenses = expenses.filter((expense) => expense.id !== id);
  saveExpense(newExpenses);
  response.json(newExpenses);
});

app.listen(4000, (error) => {
  if (error) throw error;
  console.log(`http://localhost:4000`);
});
