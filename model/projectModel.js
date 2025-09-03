const mongoose = require("mongoose")

const projectSchema = new mongoose.Schema({
    title :{
     type:String,
     required:true
     
    },
    
    language :{
     type: String,
    required:true
    },
    
    overView :{
        type: String,
        required:true
    },
    
    githubLink :{
     type : String,
     required : true,
     unique : true
    },
    
    websiteLink :{
     type : String,
     required : true
    },
    
    projectIMG :{
     type : String,
     required : true
    },
    userId:{
     type : String,
     required:true
    }

})

const projectModel = mongoose.model("projectModel",projectSchema)

module.exports = projectModel