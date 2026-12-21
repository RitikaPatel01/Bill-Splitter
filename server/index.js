import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Bill-Splitter API is running");
});

app.get("/api/groups", (req, res) => {
  res.json([{ id: 1, name: "Flat" }]);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});