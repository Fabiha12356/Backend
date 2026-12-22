import express from 'express'
import dta from './config/db.mjs'
import Users from './config/Schemas/Schema.mjs'
const app = express()
const port = 8000


console.log("hello")

app.use(express.json())


const middleware1 = (req,res,next)=>{
 console.log("middle first")
 next()
}
console.log("hello")
console.log("hello")
console.log("hello")
console.log("hello")
console.log("hello")
console.log("hello")
console.log("hello")

let fruits = ["apple","mango","banana"]

//Get:-
app.get('/fabiha', middleware1, async(req, res) => {
   
    const users = await Users.find({})
    console.log(users)

    res.status(200).json({
        message : " Read Successfully",
        user : users
    })

})


//Post:-
app.post('/fabiha', middleware1, async(req, res) => {

    const{userName , userCourse , userAge} = req.body
      const users = await Users.create({
        name :  userName,
        course : userCourse,
        age : userAge
      })

    res.status(201).json({
        message : "Data Created Successfuly",
        users,
    })

})


//Put:-

app.put('/fabiha', async(req, res) => {
    
    const {userName,userCourse} = req.body

    const users = await Users.updateMany(
            { age : 16 },
        { $set: { course: userCourse } }
    )
console.log(users)
    
    res.json({
        message : "Updata Successfully!",
       users
    })

})

app.delete('/fabiha' , async(req,res)=>{


const users = await Users.deleteMany({
    course : 'web'
})
console.log(users)
res.json({
        message : "Delete Successfully!",
        users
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

