import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    productname: {
        type: String, 
        required: true,
        trim: true
    },

    brand:{
        type: String,
        required: true
    },

    category: {
        type: String,
        enum:[
            'laptop', 'cpu', 'gpu', 'ram', 'motherboard', 'cooling-fan', 'aio-cooler', 'cabinet', 'mouse',
            'keyboard', 'keyboard-mouse-combo', 'mouse-pad'
        ],
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    stock: {
        type: Number,
        required: true,
        min: 0
    },

    image: {
        type: String
    },

    description:{
        type: mongoose.Schema.Types.Mixed,
        default: {},
    },

},{
    timestamps: true,
});

module.exports = mongoose.model('Product', ProductSchema);