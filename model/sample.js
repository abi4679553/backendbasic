const mongoose = require("mongoose");

const sampleSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: String, required: true },
    email: { type: String, required: true, unique: true }
});

const Data = mongoose.model("FormRegister", sampleSchema);

module.exports = Data;