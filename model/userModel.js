const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
      userName:{
        type:String,
        required:true
      },
      userEmail:{
        type:String,
        required:true,
        unique:true
      },
      userPassword:{
          type:String,
          required:true
      },
      github:{
          type:String
      },
      linkedin:{
          type:String
      },
      profilePic:{
          type:String
      }
})

const users = mongoose.model("users",userSchema)

module.exports = users