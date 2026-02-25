const mongoose = require('mongoose');
const { type } = require('os');

const clientSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String,
    Usertype: {
      type:String,
      enum:['employer','jobSeeker']
    },
    profilePicture: String,
    resume: String,
    Skills: String,
    experience: {
      company: String,
      position: String,
      duration: String
    },
    company: String,
},{timestamps: true});

const Client = mongoose.model('client',clientSchema);
module.exports = Client;

