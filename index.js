import express from 'express'
import dta from './config/db.mjs'
import routing from './Router/UsersRouting.mjs'
const app = express()
const port = 8000


console.log("hello")

app.use(express.json())


const middleware1 = (req,res,next)=>{
 console.log("middle first")
 next()
}

//Api fecthinG

app.use("/users", middleware1 ,routing )


//mongoodb connection:-
dta()


app.listen(port, () => {
    console.log(`Server running on ${port}`)
})

setInterval(() => {
    console.log("Server is still running...")
}, 5000)

