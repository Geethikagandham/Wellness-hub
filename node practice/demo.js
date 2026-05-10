const mo=require('./register.js');
const express=require('express');
// function Say()
// {
//     console.log("Hello");
// }
// Say();
// mo.CheckforUser()
// mo.registerUser()
const app=express();

app.get('/',(req,res)=>{
    res.send("Hey, Welcome")
})
app.listen(3000,()=>{
    console.log("Server is running")
})