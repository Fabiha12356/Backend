import express from 'express'
import dta from './config/db.mjs'
import Users from './config/Schemas/Schema'
const app = express()
const port = 8000


console.log("hello")

app.use(express.json())


const middleware1 = (req,res,next)=>{
 console.log("middle first")
 next()
}

let fruits = ["apple","mango","banana"]

//Get:-
app.get('/fabiha', middleware1,(req, res) => {
   
    console.log("hehehe")

    res.status(200).json({
        message : "successfully",
        fruit :  fruits
    })

})


//Post:-
app.post('/fabiha', middleware1, (req, res) => {

    console.log(req.body.fruits)
    console.log(req.body.fruits1)

    fruits.push(req.body.fruits , req.body.fruits1)

    res.status(201).json({
        message : "Data Created Successfuly",
        fruit : fruits
    })

})


//Put:-

app.put('/fabiha/:indexNo', (req, res) => {
    
    console.log(req.params.indexNo)
    console.log(req.body)


    fruits[req.params.indexNo] = req.body.fruit
    res.json({
        message : "Updata Successfully!",
      fruit : fruits
    })

})

app.delete('/fabiha/:indexNo' , (req,res)=>{

fruits.splice(req.params.indexNo,1)

res.json({
        message : "Delete Successfully!",
      fruit : fruits
    })
})

//mongoodb connection:-
dta()


app.listen(port, () => {
    console.log(`Server running on ${port}`)
})

setInterval(() => {
    console.log("Server is still running...")
}, 5000)

