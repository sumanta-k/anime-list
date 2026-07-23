import express from "express";
const app = express();

// add / route to get
app.get("/", (req,res) => {
  res.status(200).send("<h1>Homepage</h1>");
});

// add /instagram route
app.get("/instagram", (req,res) => {
  res.status(200).send("<h1>Instagram Page</h1>");
});

// add /about route
app.get("/about", (req,res) => {
  res.status(200).send("<h1>About Page</h1>");
});

export default app;