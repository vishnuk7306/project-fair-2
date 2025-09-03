
const users = require("../model/userModel")
const jwt = require("jsonwebtoken")

// register
exports.registerController= async(req,res)=>{
    console.log(req.body);
    const {userName,userEmail,userPassword}= req.body
    try{
      const existingUser = await users.findOne({userEmail})
      if(existingUser){
          res.status(406).json("user already existing")
      }else{
        const newUser = new users({
          userName,userEmail,userPassword,github:"",linkedin:"",profilePic:""
        })
        await newUser.save()
        res.status(200).json(newUser)
      }

    }catch(err){
      res.status(401).json(err)
    }
  
}



// login

exports.loginController= async(req,res)=>{
   const { userEmail,userPassword}= req.body
   try{
       const existingUser = await users.findOne({userEmail,userPassword}) 
       if(existingUser){
        // token
          const token = jwt.sign({userId:existingUser._id},process.env.JWTPASSWORD)
          res.status(200).json({user:existingUser,token})
       }else{
        res.status(406).json("incorrect password or email")
       }   
   }catch(err){
    res.status(404).json(err)
   }
}




// profile update


exports.updateProfileController= async(req,res)=>{
 
 
    const {userName,userEmail,userPassword,github,linkedin,profilePic} = req.body
    const reUploadFiles = req.file?req.file.filename:profilePic
       const userId = req.userId
    try{
      const updatedProfile = await users.findByIdAndUpdate({_id:userId},{
        userName,userEmail,userPassword,github,linkedin,profilePic:reUploadFiles
      },{new:true})
      await updatedProfile.save()
      res.status(200).json(updatedProfile)

    }catch(err){
       res.status(401).json(err)
    }
}