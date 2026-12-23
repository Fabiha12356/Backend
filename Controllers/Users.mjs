import Users from "../Schemas/Schema.mjs"


const Getdata = async(req, res) => {
   
    const users = await Users.find({})
    console.log(users)

    res.status(200).json({
        message : "Read Successfully",
        user : users
    })

}

const Postdata = async(req, res) => {

    const{userName , userCourse , userAge} = req.body
      const users = await Users.create({
        name :  userName,
        course : userCourse,
        age : userAge
      })

    res.status(201).json({
        message : "Data Created Successfuly",
        users
    })
}

const Updatedta = async(req, res) => {
    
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

}

const deleteDta = async(req,res)=>{


const users = await Users.deleteMany({
    course : 'Aperiam inventore vo'
})
console.log(users)
res.json({
        message : "Delete Successfully!",
        users
    })
}

export {Getdata,Postdata,Updatedta,deleteDta} 