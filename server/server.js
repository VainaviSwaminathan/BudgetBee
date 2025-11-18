require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// auth routes
const authRoutes = require("./routes/auth.routes");
app.use("/api/auth", authRoutes);

// test route
app.get("/", (req, res) => {
    res.send("BudgetBee API is running 🐝");
});

// connect db and start server
const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI).then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
});