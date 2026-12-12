require("dotenv").config();
const express = require("express");
const connectDB = require("./1-mern-usermanagementexercise/config/db");
const userRoutes = require("./1-mern-usermanagementexercise/routes/userRoutes");
const errorMiddleware = require("./1-mern-usermanagementexercise/middleware/middleware");

const app = express();
app.use(express.json());

connectDB();

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is running" });
});

app.use("/api/users", userRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Central error middleware
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
