require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
const expenseRoutes = require("./routes/expenseRoutes");
app.use("/api/expenses", expenseRoutes);

// test route
app.get("/", (req, res) => {
  res.send("API running...");
});

// DB connect + server start
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("🔥 DB connected");

  app.listen(5000, () => {
    console.log("🚀 Server started");
  });

})
.catch(err => console.log("❌ DB error:", err));

