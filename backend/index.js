import express, { urlencoded } from "express"
import Connection  from "./database/db.js";
import cors from "cors";
import routes from "./routes/route.js";
import dotenv from "dotenv"


dotenv.config();
Connection();
const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}) );


app.use("/", routes)


// for undefined routes
app.use((req,res)=>{
    res.status(404).json(
        {
            "message":"You are accessing undefined route"
        }
    )
})

app.listen(PORT, () => {
  console.log("Server is running");
});
