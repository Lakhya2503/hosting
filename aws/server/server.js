import express from "express";
import cors from "cors";

const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(cors());

app.get("/api/message", (req, res) => {
  res.json({
    message: "hello from backend",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`⚙️  SERVER IS RUNING ON AT https://localhost:${PORT}`);
});
