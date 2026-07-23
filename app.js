const express = require("express");
const PORT = 8080;
const app = express();
// add / route to get
app.get("/", (req,res) => {
  res.status(200).send("<h1>Homepage</h1>");
});

app.listen(PORT,()=>{
  console.log(`server is running on http://127.0.0.1:${PORT}`);
});
