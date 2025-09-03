require("dotenv").config()
const express = require("express")
const cors = require("cors")
const router= require("./routes/router")
require("./database/dbConnection")

const PFserver = express()

PFserver.use(cors())


PFserver.use(express.json())

PFserver.use(router)
PFserver.use("/upload",express.static("./upload"))

const PORT = 3000 || process.env.PORT

PFserver.listen(PORT,()=>{
    console.log("pf server strted in port 3000");
    
})

PFserver.get("/",(req,res)=>{
     res.status(200).send(`<h1>vishnu k </h1>`)
})

