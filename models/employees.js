import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name : {type : String, requried : true},
    password : {type : String, requried : true},
    imageUrl : {type : String, requried : true},
    role : {type : String, requried : true},
})

export default mongoose.model("employees",employeeSchema)