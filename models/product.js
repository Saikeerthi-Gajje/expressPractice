var mongoose = require('mongoose');

var productSchema = new mongoose.Schema({
    productName : String,
    productDescription:String,
    productPrice:String,
    productImage:String,
    productCategory:String
})

module.exports = mongoose.model('product', productSchema)