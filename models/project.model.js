const mongoose = require("mongoose");


const projectSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,   
    },
    clientName:{
        type:String,
        requried:true,
    },
    serviceType:{
        type:String,
        enum:["jersey-design", "flyer-design","photography","webdev", "side-quest"],
        default:"side-quest"
    },
    status:{
        type:String,
        enum:["pending", "in-progress", "completed"],
        default:"pending"
    },
    budget:{
        type:Number,
        default:0
    }
    ,
    deliverables:{
        type:[String],
        default:[]

    }
})

module.exports = mongoose.model("Project", projectSchema)