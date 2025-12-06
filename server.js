const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "review_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected!");
});

app.post("/add-review", (req, res) => {
  const { username, comment, rating } = req.body;

  const sql = "INSERT INTO reviews (username, comment, rating) VALUES (?, ?, ?)";

  db.query(sql, [username, comment, rating], (err, result) => {
    if (err) throw err;
    res.send({ message: "Review added successfully" });
  });
});

app.get("/reviews", (req, res) => {
  const sql = "SELECT * FROM reviews ORDER BY time DESC";
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.send(results);
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));
