import uploadRoutes from "./routes/upload.js";
import summarizeRoutes from "./routes/summarize.js";
const express = require('express');
const connectDB = require('./config/db');
const dotenv = require('dotenv');
const cors = require('cors');
require("dotenv").config()

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/summarize", summarizeRoutes);
app.use("/api/upload", uploadRoutes);
app.use('/api/auth', require('./routes/auth.routes'));
const projectRoutes = require('./routes/project.routes');
app.use('/api/projects', projectRoutes);
const assistantRoutes = require("./routes/assistant");
app.use("/api/assistant", assistantRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));