import dotenv from "dotenv"
import mongoose from "mongoose";
import { db_name } from "./constants.js";
import connectdb from "./db/index.js";
import { app } from "./app.js";


dotenv.config({
    path:'./.env'
})




connectdb()
.then(()=>{
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`server running at port:${process.env.PORT}`);
    })
})
.catch((err)=>{
    console.log("Mongodb connection failed",err);
})