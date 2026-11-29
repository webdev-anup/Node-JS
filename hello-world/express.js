const express = require("express");

const app = express();

app.get("/", (req, res) => {
  return res.send("hello from Home Page");
});

app.get("/about", (req, res) => {
  return res.send(`hello ${req.query.name}`)

});

app.listen(8000, () => console.log("Server is listening"));

// app.get("/about", (req, res) => {
//   return res.send("hello from About Page" + ' hey ' + req.query.name + ' you are ' + req.query.age);
// });

// app.listen(8000, () => console.log("Server is listening"));

