import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },
  role: {
  type: String,
  default: "user"
},

  phone: {
    type: String,
    required: false
  }
});


const Auth = new mongoose.model('User', authSchema)

export default Auth;

