// app create
const express = require('express') ; 
const app = express() ; 

// PORT 
require('dotenv').config() ; 
const port = process.env.PORT || 3000 ;  

// middle ware add
app.use(express.json()) ; 
const fileUpload = require('express-fileupload') ; 
app.use(fileUpload({
  useTempFiles : true ,
  tempFileDir : '/tmp/'
})) ; 

// db connection 
const dbConnect = require('./config/database') ; 
dbConnect() ; 

// cloudinary connection 
const cloudinaryConnect = require('./config/cloudinary') ; 
cloudinaryConnect() ; 

// api route mount 
const Upload = require('./routes/FileUpload') ; 
app.use('/api/v1/upload',Upload) ; 

// activate server
app.listen(port,()=>{
  console.log(`App is running at port ${port}`) ; 
})