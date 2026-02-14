const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    transactionId: String,
    amount: Number,
    status: String,
    systemAmount: Number,
    difference: Number,
    isMatched: Boolean,
});

module.exports = mongoose.model("Transaction", transactionSchema);
