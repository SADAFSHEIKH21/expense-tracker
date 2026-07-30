const express = require("express");
const router = express.Router(); // like @RestController + @RequestMapping("/api/expenses")
const Expense = require("../models/Expense");

// POST /api/expenses  -> Add new expense
// Similar to @PostMapping in a Spring Controller
router.post("/", async (req, res) => {
  try {
    const { amount, description, category, date } = req.body;

    if (!amount || !description || !category || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newExpense = new Expense({ amount, description, category, date });
    const savedExpense = await newExpense.save(); // like repository.save() in JPA

    res.status(201).json(savedExpense);
  } catch (err) {
    res.status(500).json({ message: "Error adding expense", error: err.message });
  }
});

// GET /api/expenses -> Get all expenses
// Similar to @GetMapping, returning List<Expense>
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 }); // newest first
    res.status(200).json(expenses);
  } catch (err) {
    res.status(500).json({ message: "Error fetching expenses", error: err.message });
  }
});

// DELETE /api/expenses/:id -> Delete an expense by id
// Similar to @DeleteMapping("/{id}")
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Expense.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({ message: "Expense deleted", id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: "Error deleting expense", error: err.message });
  }
});

module.exports = router;
