require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db"); // Panggil koneksi Neon
const app = express();
const PORT = process.env.PORT || 3002;

// === MIDDLEWARE ===
app.use(cors());
app.use(express.json());

app.get("/status", (req, res) => {
  res.json({ ok: true, service: "vendor-b-api" });
});

// === Vendor B API Route: Mengambil data dari Neon ===
app.get("/products/standard", async (req, res, next) => {
  try {
    const sql = `
      SELECT sku, "productName", price, "isAvailable" 
      FROM products_vendor_b 
      ORDER BY sku ASC
    `;
    const result = await db.query(sql);
    // Data dikembalikan dengan tipe data yang sesuai (price: Number, isAvailable: Boolean)
    res.json(result.rows); 
  } catch (err) {
    console.error("Error fetching data from Vendor B DB:", err.stack);
    next(err);
  }
});

// === FALLBACK & ERROR HANDLING ===
app.use((req, res) => {
  res.status(404).json({ error: "Rute tidak ditemukan" });
});

app.use((err, req, res, next) => {
  console.error("[SERVER ERROR M2]", err.stack);
  res.status(500).json
});

  app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server M2 aktif di http://localhost:${PORT}`);
});
