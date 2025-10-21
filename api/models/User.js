const mongoose = require('mongoose');
const RoleEnum = ['Publisher','Regular Pioneer','Coordinator','Group Overseer','Secretary','ADMIN'];
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  roles: { type: [String], enum: RoleEnum, default: ['Publisher'] }
},{ timestamps: true });
module.exports = mongoose.model('User', UserSchema);
