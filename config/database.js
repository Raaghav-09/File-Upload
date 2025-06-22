const mongoose = require('mongoose') ; 

require('dotenv').config() ; 
const dburl = process.env.DATABASE_URL ; 

const dbConnect = () => {
  mongoose.connect(dburl)
  .then(()=>{
    console.log("DB Connection Successful") ; 
  })
  .catch((error) => {
    console.log("DB Connection Issues") ; 
    console.error(error) ; 
    process.exit(1) ; 
  })
}

module.exports = dbConnect ; 