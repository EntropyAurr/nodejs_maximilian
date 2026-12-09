const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "aurora-shop",
  password: "aurora",
});

module.exports = pool.promise();
