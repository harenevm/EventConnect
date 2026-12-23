const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

// MySQL DB connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "eventconnect"
});

db.connect(err => {
  if (err) return console.log("DB ERROR", err);
  console.log("MySQL Connected");
});

// ------------------- STORAGE FOR EVENT IMAGES -------------------
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// ------------------- STUDENT SIGNUP -------------------
app.post("/student/signup", (req, res) => {
  const { name, email, password } = req.body;

  db.query(
    "INSERT INTO students (name, email, password) VALUES (?, ?, ?)",
    [name, email, password],
    (err) => {
      if (err) {
        return res.json({ success: false, message: "Email already exists" });
      }
      res.json({ success: true, message: "Signup success" });
    }
  );
});

// ------------------- STUDENT LOGIN -------------------
app.post("/student/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM students WHERE email = ? AND password = ?",
    [email, password],
    (err, results) => {
      if (results.length > 0) {
        res.json({ success: true });
      } else {
        res.json({ success: false, message: "Invalid credentials" });
      }
    }
  );
});

// ------------------- ORGANIZER LOGIN -------------------
app.post("/organizer/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM organizers WHERE email = ? AND password = ?",
    [email, password],
    (err, results) => {
      if (results.length > 0) {
        res.json({ success: true });
      } else {
        res.json({ success: false, message: "Invalid credentials" });
      }
    }
  );
});

// ------------------- EVENT UPLOAD -------------------
app.post("/api/events", upload.single("image"), (req, res) => {
  const { title, description, link } = req.body;

  const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

  db.query(
    "INSERT INTO events (title, description, link, image_url) VALUES (?, ?, ?, ?)",
    [title, description, link, imagePath],
    (err) => {
      if (err) return res.json({ success: false });
      res.json({ success: true });
    }
  );
});

// ------------------- GET ALL EVENTS -------------------
app.get("/api/events", (req, res) => {
  db.query("SELECT * FROM events ORDER BY id DESC", (err, results) => {
    res.json(results);
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));
