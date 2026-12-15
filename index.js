import express from 'express'

const app = express()
const port = 8000


console.log("hello")

app.use(express.json())


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/user', (req, res) => {
  res.send('Hello Users')
})

app.get('/clients', (req, res) => {
  res.send('Hello Clients')
})
app.get('/fabiha', (req, res) => {
  res.send('Hello Fabiha')
})
app.get('/miss', (req, res) => {
  res.send('Hello Muhatrma')
})

app.post('/user', (req, res) => {

    console.log(req.body)

    res.send("Data received successfully!")

})


app.post('/fabiha', (req, res) => {

    console.log("HELLO FABIHA")

    console.log(req.body)

    res.send("Data received!")

})
console.log("Before listen")


console.log("PUT ROUTE REGISTERED")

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
