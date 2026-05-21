const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
    name: String,
    certificateId: {
        type: String,
        unique: true
    },
    course: String,
    admissionDate: String,
    completionDate: String,
    attendance: String,
    examScore: String,
    grade: String,
    certificateFile: String // PDF file path
});

module.exports = mongoose.model("Certificate", certificateSchema);