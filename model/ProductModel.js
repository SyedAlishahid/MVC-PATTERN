const { Schema, model } = require("mongoose");

const ProductDetails = new Schema({
    name: {
        type: String,
        required: true,
        maxlength: 50
    },
    price: {
        type: Number,
        required: true,
    },
    description: {
        type: String,
        required: true,
        maxlength: 200
    },
    category: {
        type: String,
        required: true,
        maxlength: 50
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const ProductData = model("Product", ProductDetails)

module.exports = ProductData;