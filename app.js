const path = require("path");

const express = require("express");

const app = express();

// Set view engine to EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index", {
    title: "Dummy SSR App",
    message: "Hello from Server Side Rendering!",
  });
});

module.exports = app;
