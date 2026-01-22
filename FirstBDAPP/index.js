const express = require("express");

const app = express();

const port = 3000;

// adding middlewares
app.use(express.json());

//get method
app.get("/", (req, res) => {
  res.send(`<h1> this is a hading </h1>`);
});
app.post("/car", (req, res) => {
  res.send(`Received a post request`);
});
app.post("/cara", (req, res) => {
  res.send(`Received a post request on cara rout`);
});
app.get("/cara", (req, res) => {
  res.send(`Received a get request on cara rout`);
});
app.listen(port, () => {
  console.log("App Started");
});
