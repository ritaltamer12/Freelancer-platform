const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
    title: String,
    description: String,
    requiredSkill: String,
    experienceLevel: {
        type: String,
        enum: ['entry','mid','senior']
    },
    salaryMin: Number,
    salaryMax: Number,
    location: String,
},{timestamps : true});

const Jobs = mongoose.model('Jobs',JobSchema);
module.exports = Jobs;