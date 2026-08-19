const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const healthRoutes = require("./routes/healthRoutes");

const notFoundMiddleware = require("./middlewares/notFoundMiddleware");
const errorMiddleware = require("./middlewares/errorMiddleware");

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

connectDB();
app.use(express.json());

app.use("/api", healthRoutes);
app.use(notFoundMiddleware);

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});