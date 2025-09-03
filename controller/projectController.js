const projectModel = require("../model/projectModel")
const jwt = require("jsonwebtoken")
const { rawListeners } = require("../model/userModel")

// addproject

exports.addProject= async(req,res)=>{
  const userId = req.userId
  const {title,language,overView,githubLink,websiteLink} = req.body 
  const projectIMG = req.file.filename

   
    try{
       const existingProject = await projectModel.findOne({githubLink})
         if(existingProject){
             res.status(406).json("project already exist")
       }else{
           const newProjects =  new projectModel({
            title,language,overView,githubLink,websiteLink,projectIMG,userId
           })
          await newProjects.save()
          res.status(200).json(newProjects)
       }

     }catch(err){
         res.status(404).json(err)
      }
  
}

// get project - no need of autherization

exports.getProjectsHomePage= async(req,res)=>{
    
      try{
            const  allProjects = await projectModel.find().limit(3) 
            res.status(200).json(allProjects)

      }catch(err){
         res.status(401).json(err)
      }
      
}

//get all projects
exports.getAllProjects= async( req,res)=>{
     const searchkey = req.query.search
     console.log(searchkey);
     const query = {
       language :{ $regex:searchkey,$options:"i"}
     }
     
      try{ 
     
     const allProjects = await projectModel.find(query)
     res.status(200).json(allProjects)
      
     }catch(err){
      res.status(406).json(err)
    }
}

exports.userProjectsGet= async(req,res)=>{
    const userId = req.userId
    try{
      const allProjects = await projectModel.find({userId})
      res.status(200).json(allProjects)

    }catch(err){
        res.status(406).json(err)
    }
}

exports.editProjectController= async(req,res)=>{
  const id = req.params.id
  const userId = req.userId
  const {title,language,overView,githubLink,websiteLink,projectIMG} = req.body
  const reUploadFiles = req.file?req.file.filename : projectIMG
  try{
    const uploadProject = await projectModel.findByIdAndUpdate({_id:id},{
      title,language,overView,githubLink,websiteLink,projectIMG:reUploadFiles,userId
    },{new:true})
    await uploadProject.save()
    res.status(200).json(uploadProject)
  }catch(err){
      res.status(404).json(err)
  }
  

}

exports.deleteProjectsController = async(req,res)=>{
   
    const {id} = req.params
    try{
          const deletedProject = await projectModel.findByIdAndDelete({_id:id})
          res.status(200).json(deletedProject)

    }catch(err){
          res.status(401).json(err)
    }
}



