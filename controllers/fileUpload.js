const File = require('../models/File') ; 
const cloudinary = require('cloudinary').v2 ; 

// localFileUpload Handler
exports.localFileUpload = async (req ,res ) => {
  try{
    // fetch file from request
    const file = req.files.file ; 
    console.log("File -> ",file) ; 
 
    // create path where file need to be stored on server
    let path = __dirname + "/Files/" + Date.now() + `.${file.name.split('.').pop()}` ; 
    console.log("Path ->" , path) ; 

    // add path to move function
    file.mv(path , (err) => {
      if(err) {
        console.log(err) ; 
        return res.status(500).json({
          success : false ,
          message : "Failed to move file"
        }) ; 
      }
      // create successful response
      res.json({
        success : true ,
        message : "Local file uploaded successfully"
      }) ; 
    }) ; 
  }
  catch(error){
    console.log(error) ; 
    res.status(500).json({
      success : false ,
      message : "Server error"
    }) ; 
  }
}

async function uploadFileToCloudinary(file , folder , quality){
  const options = {folder} ; // object shorthand 
  // or const options = {folder : folder }
  if(quality){
    options.quality = quality ; 
  }
  options.resource_type = "auto" ; // very important
  return await cloudinary.uploader.upload(file.tempFilePath , options) ; 
  // tempFilePath comes from the middleware express-fileupload
}

// Image Upload Controller
exports.imageUpload = async (req ,res) => {
  try{
    // data fetch 
    const {name , tags , email } = req.body ; 

    const file = req.files.imageFile ; 
    console.log("File ->" , file) ;

    // validation 
    const supportedTypes = ["jpg" , "jpeg" , "png" ] ; 
    const fileType = file.name.split('.').pop().toLowerCase() ; 

    if(!supportedTypes.includes(fileType)){
      return res.status(400).json({
        success : false , 
        message : "File format not supported" 
      })
    }

    const response = await uploadFileToCloudinary(file , "Codehelp") ; 
    console.log("Respone :" , response) ; 

    // db me entry save krni hai 
    const fileData = await File.create({
      name : name , 
      tags : tags , 
      email : email ,
      imageUrl : response.secure_url  
    }) ; 

    return res.status(200).json({
      success : true , 
      imageUrl : response.secure_url ,
      message : "Image Successfully Uploaded . "
    }) ; 
  }
  catch(error){
    console.error(error) ; 
    res.status(500).json({
      success : false , 
      message : "Error while uploading image"
    }) ; 
  }
}

// Video Upload controller
exports.videoUpload = async (req , res) => {
  try{
    // data fetch 
    const {name , tags , email } = req.body ; 

    const file = req.files.videoFile ; 
    console.log("File ->" , file) ;

    // validation 
    const supportedTypes = ["mp4" , "mov" ] ; 
    const fileType = file.name.split('.').pop().toLowerCase() ; 

    if(!supportedTypes.includes(fileType)){
      return res.status(400).json({
        success : false , 
        message : "File format not supported" 
      })
    }

    const response = await uploadFileToCloudinary(file , "Codehelp") ; 
    console.log("Respone :" , response) ; 

    // db me entry save krni hai 
    const fileData = await File.create({
      name : name , 
      tags : tags , 
      email : email ,
      imageUrl : response.secure_url  
    }) ; 

    return res.status(200).json({
      success : true , 
      videoUrl : response.secure_url ,
      message : "Video Successfully Uploaded . "
    }) ; 
  }
  catch(error){
    console.error(error) ; 
    return res.status(400).json({
      success : false , 
      message : "Error while uploading video"
    })
  }
}

exports.imageReducerUpload = async (req , res) => {
  try{
    // data fetch 
    const {name , tags , email } = req.body ; 

    const file = req.files.imageFile ; 
    console.log("File ->" , file) ;

    // validation 
    const supportedTypes = ["png" , "jpg" , "jpeg" ] ; 
    const fileType = file.name.split('.').pop().toLowerCase() ; 

    if(!supportedTypes.includes(fileType)){
      return res.status(400).json({
        success : false , 
        message : "File format not supported" 
      })
    }

    const response = await uploadFileToCloudinary(file , "Codehelp" , 30) ; 
    console.log("Respone :" , response) ; 

    // db me entry save krni hai 
    const fileData = await File.create({
      name : name , 
      tags : tags , 
      email : email ,
      imageUrl : response.secure_url  
    }) ; 

    return res.status(200).json({
      success : true , 
      imageUrl : response.secure_url ,
      message : "Reduced Image Successfully Uploaded . "
    }) ; 
  }
  catch(error){
    console.error(error) ; 
    return res.status(400).json({
      success : false , 
      message : "Error while uploading reduced image"
    })
  }
}

