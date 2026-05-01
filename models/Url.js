const mongoose = require('mongoose');
const { nanoid } = require('nanoid');

const urlSchema = new mongoose.Schema({
        shortId: {
            type: String, 
            required: true, 
            unique: true,
            default: () => nanoid(8)},
    longUrl: { type: String, required: true }, 
    accessCount: { type: Number, default: 0 }},
    { timestamps: true });
module.exports = mongoose.model('Url', urlSchema);