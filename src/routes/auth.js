// backend/src/routes/auth.js
import express from "express";

const router = express.Router();

// 🧠 假資料庫：記在記憶體（重啟會清空）
const USERS = [];
let nextId = 1;

// 共用：從 request body 取基本欄位
function getUserPayload(body) {
  const { name, email, password } = body || {};
  return {
    name: (name || "").trim(),
    email: (email || "").trim().toLowerCase(),
    password: (password || "").trim(),
  };
}

// -----------------------
// 📌 註冊：POST /api/auth/register
// -----------------------
router.post("/register", (req, res) => {
  try {
    const { name, email, password } = getUserPayload(req.body);

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ error: "請完整填寫姓名、Email 和密碼。" });
    }

    const exists = USERS.find((u) => u.email === email);
    if (exists) {
      return res.status(409).json({ error: "這個 Email 已經註冊過囉。" });
    }

    const user = {
      id: nextId++,
      name,
      email,
      password, // ⚠ demo 用明碼，正式環境請記得雜湊
    };

    USERS.push(user);

    // 回傳時不要把密碼給前端
    const safeUser = { id: user.id, name: user.name, email: user.email };

    return res.json({
      message: "註冊成功！歡迎使用長者語音關懷系統～",
      user: safeUser,
    });
  } catch (err) {
    console.error("註冊錯誤:", err);
    return res.status(500).json({ error: "註冊時發生錯誤，請稍後再試。" });
  }
});

// -----------------------
// 📌 登入：POST /api/auth/login
// -----------------------
router.post("/login", (req, res) => {
  try {
    const { email, password } = getUserPayload(req.body);

    if (!email || !password) {
      return res.status(400).json({ error: "請輸入 Email 和密碼。" });
    }

    const user = USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      return res.status(401).json({ error: "帳號或密碼不正確。" });
    }

    const safeUser = { id: user.id, name: user.name, email: user.email };

    return res.json({
      message: `歡迎回來，${user.name}！`,
      user: safeUser,
    });
  } catch (err) {
    console.error("登入錯誤:", err);
    return res.status(500).json({ error: "登入時發生錯誤，請稍後再試。" });
  }
});

export default router;
