const express=require('express');
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Backend");
});

app.get('/youtube',(req,res)=>{
    res.send('youtube end point reached')
});
app.get("/data", (req, res) => {
  res.json({ name: "maria", fathername: "hussain", email:"mariahussain021@gmail.com", status: "success" });
});
app.post("/data", (req, res) => {
  res.json("post working");
});
app.put("/data", (req, res) => {
  res.json("put working");
});
app.delete("/data", (req, res) => {
  res.json("delete working");
});
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
