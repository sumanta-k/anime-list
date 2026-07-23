const express = require("express");
const PORT = 8080;
const app = express();

app.listen(PORT,()=>{
  console.log(`server is running on http://127.0.0.1:${PORT}`);
});
