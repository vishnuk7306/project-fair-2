const mulert = require("multer")


const storage = mulert.diskStorage({
    destination:(req,file,callback)=>{
        callback(null,"./upload")
    },
    filename:(req,file,callback)=>{
        callback(null,`image-${Date.now()}-${file.originalname}`)
    }

})

const multerMiddleware = mulert({
    storage
})

module.exports = multerMiddleware