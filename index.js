import express from 'express'
const app = express()
const port = 8000


console.log("hello")

app.use(express.json())


const middleware1 = (req,res,next)=>{
 console.log("middle first")
 next()
}



//Get:-
app.get('/fabiha', middleware1,(req, res) => {
   
    console.log("hehehe")

    res.status(200).json({
        message : "successfully"
    })

})


//Post:-
app.post('/fabiha', middleware1, (req, res) => {

    console.log(req.body)

    res.status(201).json({
        message : "Data Created Successfuly"
    })

})


//Put:-

app.put('/fabiha/:indexNo', (req, res) => {
    
    console.log(req.params.indexNo)
    res.json({
        message : "Updata Successfully!"
    })

})





app.listen(port, () => {
    console.log(`Server running on ${port}`)
})

setInterval(() => {
    console.log("Server is still running...")
}, 5000)

