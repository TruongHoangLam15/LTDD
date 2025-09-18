const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Kết nối MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/medicine")
  .then(() => console.log("✅ Kết nối MongoDB thành công"))
  .catch(err => console.error("❌ Lỗi kết nối:", err));

// ---------------- Schema + Model ----------------
const medicineSchema = new mongoose.Schema({
  name: String,
  price: String,
  star: String,
  description: String,
  image: String,
  id: String
});

// ép mongoose dùng đúng collection "medicine"
const Medicine = mongoose.model("Medicine", medicineSchema, "medicine");

// ---------------- API CRUD ----------------

// Thêm thuốc
app.post("/medicine", async (req, res) => {
  try {
    const med = new Medicine(req.body);
    await med.save();
    res.send(med);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Lấy tất cả thuốc
app.get("/medicine", async (req, res) => {
  const list = await Medicine.find();
  res.send(list);
});

// Lấy 1 thuốc theo id (cột id trong db chứ không phải _id của Mongo)
app.get("/medicine/:id", async (req, res) => {
  const med = await Medicine.findOne({ id: req.params.id });
  res.send(med);
});

// Cập nhật thuốc theo id
app.put("/medicine/:id", async (req, res) => {
  const med = await Medicine.findOneAndUpdate(
    { id: req.params.id },
    req.body,
    { new: true }
  );
  res.send(med);
});

// Xóa thuốc theo id
app.delete("/medicine/:id", async (req, res) => {
  await Medicine.findOneAndDelete({ id: req.params.id });
  res.send({ message: "Deleted" });
});

// ---------------- Start Server ----------------
app.listen(3000, () => console.log("🚀 Server chạy cổng 3000"));