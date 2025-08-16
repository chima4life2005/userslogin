const express = require("express");
const connectDB = require("./config/db");
const dotenv = require("dotenv").config();
const colors = require("colors");
const taskRoutes = require("./routes/TaskRoutes");
const UserRoutes = require("./routes/UserRoutes");
const bodyParser = require("body-parser");
const cors = require("cors");

connectDB();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/api/Task", taskRoutes);
app.use("/api/User", UserRoutes);

const Port = process.env.Port;

app.listen(Port, () => console.log(`Server running on port ${Port}`));
