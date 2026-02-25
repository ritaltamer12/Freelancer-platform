const { ObjectId } = require('bson');
const mongoose = require('mongoose');

const AppSchema = new mongoose.Schema({
    jobId: ObjectId,
    seekerId: ObjectId,
    seekerName: String,
    resume: String,
    status: {
        type: String,
        enum: ["pending", "accepted", "rejected"]
    },
    appliedAt: Date
},{timestamps : true});

const Applicaton = mongoose.model('App',AppSchema);
module.exports = Applicaton;
