const jwt = require("jsonwebtoken")


const jwtMiddleware = (req,res,next)=>{
     console.log("inside middleware");

     const tokenHeader = req.headers['authorization']
     console.log(tokenHeader);

     if(tokenHeader){
     const token = tokenHeader.split(" ")[1]
     console.log(token);
     
     
      try{
        const jwtResponce = jwt.verify(token,process.env.JWTPASSWORD)
      
        req.userId = jwtResponce.userId
        next()
      }catch(err){
        res.status(401).json(err)
      }
        
       
     }else{
       res.status(404).json("authorization failed... token missing")
     }
     
     
     
}

module.exports = jwtMiddleware