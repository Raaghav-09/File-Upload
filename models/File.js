const mongoose = require('mongoose') ;  
const nodemailer = require('nodemailer') ; 
require('dotenv').config() ; 

const fileSchema = new mongoose.Schema({
  name : {
    type : String , 
    required : true 
  } , 
  imageUrl : {
    type : String ,
  } , 
  tags : {
    type : String ,
  },
  email : {
    type : String ,
  }
}) ; 

// post middleware 
fileSchema.post("save" , async function (docs) {
  // this docs has the entry that is in the mongoDB entry
  try{
    // transporter 
    const transporter = nodemailer.createTransport({
      host : process.env.MAIL_HOST ,
      auth : {
        user : process.env.MAIL_USER ,
        pass : process.env.MAIL_PASS 
      }
    }) ; 

    // send mail
    let info = await transporter.sendMail({
      from : "Raghav" ,
      to : docs.email ,
      subject : "File Upload Testing" , 
      html : `<h2> Hello Jee , Kaise ho sare ke sare </h2> <p>File Uploaded Successfully</p>`
    }) ; 

    console.log(info) ; 

  }
  catch(error){
    console.error(error) ; 
    
  }
})

module.exports = mongoose.model('File',fileSchema) ;