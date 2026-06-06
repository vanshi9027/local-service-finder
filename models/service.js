const  mongoose = require("mongoose");

const Schema = mongoose.Schema;
const serviceSchema = new Schema({
 
    title: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    rating: {
        type: Number,
        default: 0
    },
     image: {
        type: String,
        default : "https://images.unsplash.com/photo-1518770660439-4636190af475", 
        set :(v) => v==" " ? "https://images.unsplash.com/photo-1518770660439-4636190af475" : v,
        required: true
    },

    contact: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    created_At: {
        type: Date,
        default: Date.now
    }
});

const Service = mongoose.model("Service" , serviceSchema);


module.exports = Service;
