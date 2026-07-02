const express = require("express")
const sequelize = require("./utils/dbConfig")

const cors = require("cors")
const port = process.env.PORT || 4000

const expenseRoutes =require("./routes/expenseRoutes")

const app =express()
app.use(cors())
app.use(express.json())

app.get("/", (req,res)=>{
    res.json("welcome to expense tracker")
})

app.use("/expense",expenseRoutes)

sequelize.sync().then(()=>{
   app.listen(port,()=>{
    console.log("server connected")
})
}).catch((error=>{
  console.log(error)
}))