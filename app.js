import express from "express";
const PORT = 8080;
import app from "./index.js";

app.listen(PORT,()=>{
  console.log(`server is running on http://127.0.0.1:${PORT}`);
});
