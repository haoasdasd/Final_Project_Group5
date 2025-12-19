import app from './app';
import { PORT } from './config/env';

// --- DÁN ĐOẠN NÀY VÀO SERVER.TS ĐỂ CÓ DỮ LIỆU ---

// Dữ liệu giả lập
const MOCK_USERS = [
  { id: "1", fullName: "Admin User", email: "admin@test.com", role: "ADMIN", status: "active" },
  { id: "2", fullName: "Nguyen Van A", email: "user1@test.com", role: "MEMBER", status: "active" },
  { id: "3", fullName: "Tran Thi B", email: "user2@test.com", role: "MEMBER", status: "inactive" },
  { id: "4", fullName: "Le Van C", email: "user3@test.com", role: "MEMBER", status: "active" },
];

// Tạo API giả để Frontend gọi
app.get("/api/users", (req, res) => {
  res.json(MOCK_USERS);
});

// API giả để tạo Task (Gán việc) luôn cho đỡ lỗi 404
app.post("/api/tasks", (req, res) => {
  console.log("Đã nhận yêu cầu tạo task:", req.body);
  res.status(201).json({ message: "Tạo task thành công", task: req.body });
});

// ------------------------------------------------


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
