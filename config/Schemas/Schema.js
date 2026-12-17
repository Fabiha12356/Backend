import mongoose from "mongoose";


const UsersSchema = new Schema({
 name : String,
 course : String,
 age : Number
});

const Users = mongoose.model("users" , UsersSchema);

export default Users