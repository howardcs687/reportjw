const mongoose = require('mongoose');
module.exports = async function(uri){
  if(!uri) throw new Error('MONGO_URI not set');
  if(mongoose.connection.readyState===1) return mongoose;
  await mongoose.connect(uri, { autoIndex:true });
  return mongoose;
}
