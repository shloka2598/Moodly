const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const uploadRoute = require("./routes/upload");
const authRegisterRoute = require("./routes/auth/register");
const authLoginRoute = require("./routes/auth/login");
const linkGenerateRoute = require("./routes/link/generate");
const linkAcceptRoute = require("./routes/link/accept");
const caregiverRoutes = require("./routes/caregiver");
const elderRoutes = require("./routes/elder");

connectDB();

const app = express();
app.use(cors());

app.use("/api", uploadRoute);
app.use(express.json());
app.use("/api/auth", authRegisterRoute);
app.use("/api/auth", authLoginRoute);
app.use("/api/link", linkGenerateRoute);
app.use("/api/link", linkAcceptRoute);
app.use("/api/caregiver", caregiverRoutes);
app.use("/api/elder", elderRoutes);

const server = app.listen(0, () => {
  console.log("Server running on port:", server.address().port);
});
