// backend/src/app.js
import express from "express";
import cors from "cors";

import chatRouter from "./routes/chat.js";
import sttRouter from "./routes/stt.js";
import ttsRouter from "./routes/tts.js";
import careRouter from "./routes/care.js";
import healthAnalysisRouter from "./routes/health-analysis.js";
import authRouter from "./routes/auth.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Elderly Care Backend is running.");
});

// 語音 / 聊天 / 關懷 / 健康趨勢
app.use("/api/chat", chatRouter);
app.use("/api/stt", sttRouter);
app.use("/api/tts", ttsRouter);
app.use("/api/care", careRouter);
app.use("/api/health-analysis", healthAnalysisRouter);
app.use("/api/auth", authRouter);

export default app;
