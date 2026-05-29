const express = require("express")
const app = express();
const port = 5000;

app.listen(port,()=>{
    console.log("backend running")
})

for(i=0;i<=5;i++){
    console.log("value:",i)
}

app.get('/',(req,res)=>{
    res.send(i)
})