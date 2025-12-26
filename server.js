import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";              // ✅ MISSING LINE
import loadModels from "./utils/dynamicModel.js";
import generateCRUDRoutes from "./utils/dynamicRouter.js";

dotenv.config();                           // ✅ VERY IMPORTANT

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

/**
 * Connect MongoDB
 */
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ Mongo error:", err));

/**
 * Load models & attach routes
 */
async function init() {
  const loadedModels = await loadModels();

  Object.entries(loadedModels).forEach(([name, Model]) => {
    app.use(`/api/${name}`, generateCRUDRoutes(Model));
    console.log(`🚀 Route mounted: /api/${name}`);
  });
}

init();

app.get("/", (req, res) => {
  res.send("Dynamic CRUD API Running 🚀");
});

app.listen(PORT, () =>
  console.log(`🔥 Server running on http://localhost:${PORT}`)
);
