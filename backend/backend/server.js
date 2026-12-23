// server.js
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Serve uploaded images (absolute path)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ==============================
// MULTER IMAGE STORAGE
// ==============================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// ==============================
// MYSQL CONNECTION
// ==============================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "vmh646@mysql",
  database: "eventconnect"
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection error:", err);
    process.exit(1);
  }
  console.log("MySQL Connected");
});

// -----------------------------
// ORGANIZER LOGIN
// -----------------------------
app.post("/organizer/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM organizers WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, data) => {
    if (err) {
      console.error("Organizer login DB error:", err);
      return res.json({ success: false, message: "DB error" });
    }

    if (data.length > 0) {
      return res.json({ success: true, message: "Organizer logged in" });
    } else {
      return res.json({ success: false, message: "Invalid organizer credentials" });
    }
  });
});

// -----------------------------
// ORGANIZER UPLOAD EVENT
// -----------------------------
app.post("/organizer/upload-event", upload.single("image"), (req, res) => {
  const { title, description, link } = req.body;
  // store in image_path because your DB column is image_path
  const image_path = req.file ? "/uploads/" + req.file.filename : null;

  console.log("INSERTING:", { title, description, link, image_path });

  const sql = `
    INSERT INTO events (title, description, link, image_path)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [title, description, link, image_path], (err, result) => {
    if (err) {
      console.error("DB INSERT ERROR:", err);
      return res.status(500).json({ success: false, message: "DB insert failed" });
    }

    res.json({ success: true, message: "Event uploaded successfully", id: result.insertId });
  });
});

// -----------------------------
// GET ALL EVENTS (STUDENT VIEW)
// -----------------------------
app.get("/events", (req, res) => {
  db.query("SELECT * FROM events ORDER BY created_at DESC", (err, data) => {
    if (err) {
      console.error("EVENT FETCH ERROR:", err);
      return res.json({ success: false, events: [] });
    }
    res.json({ success: true, events: data });
  });
});

// -----------------------------
// STUDENT SIGNUP
// -----------------------------
app.post("/student/signup", (req, res) => {
  const { name, email, password } = req.body;

  const sqlCheck = "SELECT * FROM students WHERE email = ?";
  db.query(sqlCheck, [email], (err, result) => {
    if (err) {
      console.error("Signup DB check error:", err);
      return res.json({ success: false, message: "DB error" });
    }

    if (result.length > 0) {
      return res.json({ success: false, message: "Email already exists" });
    }

    const sqlInsert = "INSERT INTO students (name, email, password) VALUES (?, ?, ?)";
    db.query(sqlInsert, [name, email, password], (err2) => {
      if (err2) {
        console.error("Signup insert error:", err2);
        return res.json({ success: false, message: "Signup failed" });
      }

      return res.json({ success: true, message: "Signup successful" });
    });
  });
});

// -----------------------------
// STUDENT LOGIN
// -----------------------------
app.post("/student/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM students WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, result) => {
    if (err) {
      console.error("Student login DB error:", err);
      return res.json({ success: false, message: "DB error" });
    }

    if (result.length === 0) {
      return res.json({ success: false, message: "Invalid student credentials" });
    }

    return res.json({
      success: true,
      message: "Student logged in",
      student: result[0]
    });
  });
});

// -----------------------------
// START SERVER
// -----------------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
