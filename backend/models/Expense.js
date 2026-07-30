const mongoose = require("mongoose");

// Think of this like a JPA @Entity class in Spring Boot.
// mongoose.Schema defines the "shape" of a document, similar to entity fields.
const expenseSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// mongoose.model() is roughly like a Spring Data JPA Repository + Entity combined.
// It gives us Expense.find(), Expense.create(), Expense.findByIdAndDelete(), etc.
// for free, similar to how JpaRepository gives you save(), findAll(), deleteById().
module.exports = mongoose.model("Expense", expenseSchema);
