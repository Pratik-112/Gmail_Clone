import mongoose from "mongoose";

const Connection = ()=>{
    const DB_URL = process.env.DB_URL
    try{
        mongoose.connect(DB_URL);
        console.log("Database connected successfully")
        
    }
    catch(error){
        console.log("Error while connecting with the database ", error.message)
    }
}

export default Connection