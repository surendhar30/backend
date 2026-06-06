import dotenv from "dotenv"
import mongoose from "mongoose";
import { db_name } from "./constants.js";
import connectdb from "./db/index.js";


dotenv.config({
    path:'./env'
})




connectdb()