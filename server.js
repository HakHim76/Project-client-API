require("dotenv").config()


const express = require("express")
const app = express();
const mongoose = require("mongoose")

app.use(express.json())

const projectRouter = require("./routes/project.route.js")
app.use("/projects", projectRouter)



app.get("/dog", (req,res) =>{
    res.send("dog says woof")
})

const PORT = process.env.PORT


async function startServer(){
    try {
        await mongoose.connect(process.env.DB_URI)
        console.log("mongo up and running")

        app.listen(PORT, ()=>{
            console.log(`listening on port:${PORT}`)
        })
        
    } catch (error) {
        console.log("mongo connection failed miserably")
        process.exit(1)
        
    }
}

startServer()