const express = require("express");

const app = express();

app.use("/users", (req, res, next) => {
  console.log("This is user middleware");
  res.send("<h1>This is USER Page</h1>");
});

app.use("/", (req, res, next) => {
  console.log("This always runs!");
  res.send("<h1>This is HOME Page</h1>");
});

app.listen(3000);
