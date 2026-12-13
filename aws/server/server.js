import express from "express";
import cors from "cors";

const app = express();

app.use(express.static("public"));
app.use(express.json({ extended: true, limit: "40kb" }));
app.use(express.urlencoded({ extended: true, limit: "20kb" }));
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
      "http://16.179.54.123:5174"
    ],
    credentials: true,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.get("/api/message", (req, res) => {
  res.json({
    message: "hello from backend",
  });
});

const PORT = 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`⚙️  SERVER IS RUNING ON AT http://localhost:${PORT}`);
});
