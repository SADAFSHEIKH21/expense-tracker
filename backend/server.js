// This file is roughly the equivalent of your Spring Boot @SpringBootApplication
// main class + application.properties combined: it starts the server and
// configures the database connection.

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const expenseRoutes = require("./routes/expenses");

const app = express();

// Middleware (similar to filters/interceptors in Spring)
app.use(cors()); // allows the React frontend (different origin) to call this API
app.use(express.json()); // parses incoming JSON request bodies, like @RequestBody support

// Mount routes under /api/expenses
// This is like registering a controller at a base path
app.use("/api/expenses", expenseRoutes);

// Simple health check route
app.get("/", (req, res) => {
  res.send("Expense Tracker API is running");
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });
