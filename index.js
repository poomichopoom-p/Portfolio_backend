import express from "express";
import cors from "cors";
import apiRouter from "./routes/api.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", apiRouter);

app.get("/", (req, res) => {
  res.json({ message: "Portfolio API running" });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server listening on Port:${PORT}!`);
});
