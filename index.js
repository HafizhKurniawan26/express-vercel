const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Route sederhana
app.get("/", (req, res) => {
  res.json({
    message: "Hello World from Express on Vercel!",
    status: "success",
    timestamp: new Date().toISOString(),
  });
});

// Route testing kedua
app.get("/api/test", (req, res) => {
  res.json({
    message: "API test endpoint bekerja!",
    data: {
      name: "Express Vercel",
      version: "1.0.0",
    },
  });
});

// Route dengan parameter
app.get("/api/user/:id", (req, res) => {
  const { id } = req.params;
  res.json({
    user_id: id,
    message: `Data user dengan ID: ${id}`,
    data: {
      name: `User ${id}`,
      email: `user${id}@example.com`,
    },
  });
});

// Route POST
app.post("/api/data", (req, res) => {
  const { name, email } = req.body;
  res.json({
    message: "Data berhasil diterima!",
    data: {
      name: name || "Tidak ada nama",
      email: email || "Tidak ada email",
      received_at: new Date().toISOString(),
    },
  });
});

// Export untuk Vercel
module.exports = app;

// Untuk running lokal
if (require.main === module) {
  app.listen(port, () => {
    console.log(`✅ Server berjalan di http://localhost:${port}`);
    console.log("📋 Routes:");
    console.log(`  - GET  /`);
    console.log(`  - GET  /api/test`);
    console.log(`  - GET  /api/user/:id`);
    console.log(`  - POST /api/data`);
  });
}
