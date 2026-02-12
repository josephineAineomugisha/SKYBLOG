const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
authorName:{
    type: String,
    required:true
},
location:{
    type:String,
    required:true
},    
blogcontent:{
    type:String,
    required:true
},
date:{
    type:Date,
    required:true
}
})
module.exports=mongoose.model('skyBlogs',blogSchema);