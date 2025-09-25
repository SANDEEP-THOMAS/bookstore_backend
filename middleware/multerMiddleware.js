
// multer middleware used to access form data in backend

const multer = require('multer')

// to store the uploaded files

const storage = multer.diskStorage({
    destination: (req , file , callback)=>{
        callback(null ,'./Imguploads' )

    },
    filename:(req , file , callback )=>{
        callback(null , `Image - ${file.originalname}`)
    }
})

const fileFilter = (req, file , callback)=>{
    if(file.mimetype == 'image/png' || file.mimetype == 'image/jpg' || file.mimetype == 'image/jpeg'){
        callback(null , true)
    }
    else{
        callback(null , false)
       return callback(new Error('only accepts png , jpeg and jpg files'))
    }
}

const multerConfig = multer({
    storage, 
    fileFilter
})

module.exports = multerConfig