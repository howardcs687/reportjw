const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('./models/User');
(async ()=>{
  if(!process.env.MONGO_URI){ console.error('MONGO_URI not set'); process.exit(1); }
  await mongoose.connect(process.env.MONGO_URI);
  const existing = await User.findOne({ email: 'ramoshowardkingsley58@gmail.com' });
  if(existing){ console.log('Admin exists'); process.exit(0); }
  const hash = await bcrypt.hash('rmsHoward', 10);
  await User.create({ name: 'Howard Kingsley Ramos', email: 'ramoshowardkingsley58@gmail.com', passwordHash: hash, roles: ['ADMIN'] });
  console.log('Admin created');
  process.exit(0);
})();
