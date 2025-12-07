// src/server.js
import "dotenv/config"; // 讀取 .env（OPENAI_API_KEY 等）
import app from "./app.js";
import healthAnalysisRouter from "./routes/health-analysis.js";

const PORT = process.env.PORT || 3000; // ⭐ Render 會塞一個 PORT 進來

// 正常的 API path，不要用 .js 結尾
app.use("/api/health-analysis", healthAnalysisRouter);

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
  console.log(`Health analysis API: http://localhost:${PORT}/api/health-analysis`);
});
