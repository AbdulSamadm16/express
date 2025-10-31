import express from "express"
import bcrypt  from "bcryptjs";
import employees from "../models/employees.js"

const router=express.Router();


router.post("/api/employees",async(req,res)=>{
    const{name,password,imageUrl,role}=req.body;

 const hashedPassword=await bcrypt.hash(password,10)
    if(!name||!password||!imageUrl||!role){
     return res.status(400).json({message:"name,password,imageUrl,role are mandatory"})
    }else{
      await employees.create({name,password:hashedPassword,imageUrl,role})
      return res.status(200).json({message:"new employee created"})
    }

})
   
router.get("/api/employees",async(req,res)=>{
  try{
    const{name,role,limit}=req.query

    const allowedQueries=["role","name","limit"];
    const unknownQuery=Object.keys(req.query).filter((q)=>!allowedQueries.includes(q))

    if(unknownQuery.length>0){
      return res.status(400).json({message:`unknown query params:${unknownQuery.join(", ")}`})
    }

    let totalEmployees=await employees.countDocuments();

    let limitNumber=totalEmployees;
    if(limit){
      limitNumber=Number(limit)
      if(
        isNaN(limitNumber) || limitNumber<1|| limitNumber >=totalEmployees
      ){
        return res.status(400).json({message:`invalid limit value ${limitNumber}`})
      }
    }

    const filter={}
    if(name){
      filter.name=name;
    }
    if(role){
      filter.role=role;
    }

    const employeesObj=await employees.find(filter).select("-password").limit(limitNumber);
    res.status(200).json(employeesObj)
  }
  catch(error){
    res.status(500).json({message:"something went wrong"})
  }
})

router.delete("/api/employees/:id",async(req,res)=>{
  try{
    await employees.findByIdAndDelete(req.params.id)
    res.status(200).json({message:`employee with id-${req.params.id} deleted`})
  }catch(error){
    res.status(500).json({message:"something went wrong"})
  }
})

router.get("/api/employees/:id",async(req,res)=>{
  try{
    const employeeId=req.params.id;
    const employeeObj=await employees.findById(employeeId)
    if(employeeObj){
      res.status(200).json(employeeObj)
    }else{
      res.status(400).json({message:`employee with id-{employeeId}`})


    }
  }catch(err){
 res.status(500).json({message:"something went wrong"})
  }
})


router.put("/api/employees/:id",async(req,res)=>{
 try{
  const{name,password,imageUrl,role}=req.body
  const updatedData={}

  if(name){
    updatedData.name=name
  }

 if(password){
  const hashedPassword=await bcrypt.hash(password,10);
  updatedData.password=hashedPassword;
 }

 if(role){
  updatedData.role=role
 }
 if(imageUrl){
  updatedData.imageUrl=imageUrl
 }

 await employees.findByIdAndUpdate(req.params.id,updatedData,{new:true,})
 res.status(200).json({message:`employee with id-${req.params.id} has been edited`})
}catch(error){
  res.status(500).json({message:"something went wrong"})
}
})

export default router
// // create is mongodb method


// import express from "express";
// import bcrypt from "bcryptjs";
// import employees from "../models/employees.js";

// const router = express.Router();

// // ✅ POST — Create new employee
// router.post("/api/employees", async (req, res) => {
//   try {
//     const { name, password, imageUrl, role } = req.body;

//     // Validation first
//     if (!name || !password || !imageUrl || !role) {
//       return res.status(400).json({
//         message: "name, password, imageUrl, and role are mandatory",
//       });
//     }

//     // Hash the password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create employee in DB
//     const newEmployee = await employees.create({
//       name,
//       password: hashedPassword,
//       imageUrl,
//       role,
//     });

//     // Respond properly
//     return res.status(201).json({
//       message: "Employee created successfully",
//       employee: { ...newEmployee._doc, password: undefined },
//     });
//   } catch (err) {
//     res.status(500).json({ message: "Error creating employee", error: err.message });
//   }
// });

// // ✅ GET — Get all employees (with optional filters)
// router.get("/api/employees", async (req, res) => {
//   try {
//     const { name, role, limit } = req.query;

//     // Fix: include "name" and remove duplicate "role"
//     const allowedQueries = ["name", "role", "limit"];
//     const unknownQuery = Object.keys(req.query).filter(
//       (q) => !allowedQueries.includes(q)
//     );

//     if (unknownQuery.length > 0) {
//       return res
//         .status(400)
//         .json({ message: Unknown query params: ${unknownQuery.join(", ")} });
//     }

//     const totalEmployees = await employees.countDocuments();

//     // Limit handling
//     let limitNumber = totalEmployees;
//     if (limit) {
//       limitNumber = Number(limit);
//       if (isNaN(limitNumber) || limitNumber < 1 || limitNumber > totalEmployees) {
//         return res.status(400).json({ message: Invalid limit value ${limit} });
//       }
//     }

//     // Filters
//     const filter = {};
//     if (name) filter.name = name;
//     if (role) filter.role = role;

//     const employeesList = await employees
//       .find(filter)
//       .select("-password")
//       .limit(limitNumber);

//     res.status(200).json(employeesList);
//   } catch (error) {
//     res.status(500).json({ message: "Something went wrong", error: error.message });
//   }
// });

// // ✅ DELETE — Delete employee by ID
// router.delete("/api/employees/:id", async (req, res) => {
//   try {
//     const deletedEmployee = await employees.findByIdAndDelete(req.params.id);

//     if (!deletedEmployee) {
//       return res.status(404).json({ message: "Employee not found" });
//     }

//     res
//       .status(200)
//       .json({ message: Employee with id ${req.params.id} deleted successfully });
//   } catch (error) {
//     res.status(500).json({ message: "Something went wrong", error: error.message });
//   }
// });

// // ✅ GET — Get one employee by ID
// router.get("/api/employees/:id", async (req, res) => {
//   try {
//     const employee = await employees.findById(req.params.id).select("-password");

//     if (!employee) {
//       return res.status(404).json({ message: "Employee not found" });
//     }

//     res.status(200).json(employee);
//   } catch (err) {
//     res.status(500).json({ message: "Something went wrong", error: err.message });
//   }
// });

// export default router;