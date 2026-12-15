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

    console.log("HELLO FABIHA")

    console.log(req.body)

    res.send("Data received!")

})
console.log("Before listen")
console.log("PUT ROUTE REGISTERED")

//Put:-

app.put('/fabiha', (req, res) => {
    console.log("PUT REQUEST RECEIVED")

    console.log(req.body)

    res.send("why not")
})





app.listen(port, () => {
    console.log(`Server running on ${port}`)
})

setInterval(() => {
    console.log("Server is still running...")
}, 5000)


console.log("after listen!")
console.log("okkkk");
