
const mongoose = require('mongoose');

const mongobdConfig=()=>{
    mongoose.connect('mongodb+srv://exclusive-ecommerce:6rl6z8NQ1JK3ZNla@cluster0.gqtrdye.mongodb.net/?compressors=zlib')
  .then(() => console.log('Database Connected!'));

}

module.exports=mongobdConfig