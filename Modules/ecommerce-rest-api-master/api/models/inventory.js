const mongoose = require('mongoose');

const inventorySchema = mongoose.Schema({
    _id: mongoose.Schema.Types.ObjectId,
    boxId: Number,
    name: String,
    boxType: String,
    network: String
});

module.exports = mongoose.model('Inventory', inventorySchema);