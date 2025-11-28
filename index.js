let express= require("express");
require("dotenv").config();
const checkTokenMiddleWare = require("./checkTokenMiddleWare");
let app=express();
app.use(express.json())
// let myToken="12345"
console.log(process.env.MYToken)

let checkToken=(req, res, next)=>{
    console.log(req.query.token )
   if(req.query.token=="" || req.query.token==undefined){
    return res.send(
        {
            status:0,
            msg:"please fill the token"
        }

    )
   }
   if(req.query.token!=process.env.MYToken){
    return res.send(
        {
            status:0,
            msg:"fill Correct"
        
        }
    )

   }
    next();
}
app.use(checkToken)
app.get("/news",checkTokenMiddleWare,(req, res)=>{
    res.send({status:2,message:"New page API"})
}),
app.get("/",(req, res)=>{
    res.send({status:1,message:"home page API"})
}),
app.get("/news/:id",(req, res)=>
{
    let currId=req.params.id
    res.send(currId)
})
app.post("/login",(req, res)=>{
    console.log(req.data)
    res.send({status:2,message:"Post Method API  ",bodyData:req.data, queryData:req.query})
})



app.listen(process.env.PORT)