const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const { connectDB } = require("./src/database/client");

dotenv.config();
const PORT = process.env.PORT || 3000;
const app = express();

const corsOption = { origin: "http://localhost:5173" };
app.use(cors(corsOption));
app.use(express.json());
app.use(connectDB);
// Your routes
app.use("/todo", require("./src/api/routes/todo"));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
