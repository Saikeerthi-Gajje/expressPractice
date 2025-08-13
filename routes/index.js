var express = require('express');
var router = express.Router();
var Products = require('../models/product');

/* GET home page. */
router.get("/product", (req, res) => {
  Products.find()
    .then((data) => res.send(data))
    .catch((err) => console.log(err))
})

//POST Method to ADD products
router.post("/addproducts", (req, res) => {
  var myproduct = new Products(req.body);
  myproduct.save()
    .then(() => res.send({ status: "Products Added Successfully." }))
    .catch(() => res.send({ status: "Something went wrong." }))
})

//DELETE Product
router.delete("/products/:id", (req, res) => {
  var pid = req.params.id;
  Products.findOneAndDelete(pid)
    .then(() => res.send({ status: "Product Deleted Successfully." }))
    .catch(() => res.send({ status: "Something went wrong." }))
})

//PATCH method to update one property of an object
router.patch("/products/:id", (req, res) => {
  var pid = req.params.id;
  console.log(req.body);
  Products.findOneAndUpdate({ _id: pid }, { pid, ...req.body })
    .then(() => res.send({ status: "Product updated successfully" }))
    .catch((error) => {
      console.log(error)
      res.send({ status: "Something Went Wrong." })
    });

})

//PUT Method 
router.put("/products/:id", (req, res) => {
  var pid = req.params.id;
  Products.findOneAndReplace({ _id: pid }, req.body)
    .then(() => res.send({ status: "Product Updated Success" }))
    .catch((err) => res.send({ status: "Something went wrong." }))
})

//To add many products at a time
router.post("/addMany", (req, res) => {
  Products.insertMany(req.body)
    .then(() => res.send({ status: "Products added Successfully." }))
    .catch((error) => {
      console.log(error)
      res.send({ status: "Something went wrong" })
    })
})

//to get products greater than or equal to some price
//URL: http://localhost:4300/greaterthan?price=60000

router.get("/greaterthan", (req, res) => {
  var price = req.query.price;
  console.log(price);
  Products.find({ productPrice: { $gte: price } })
    .then((data) => res.send(data))
    .catch(() => res.send({ status: "Something went wrong." }))
})


//to get products less than someprice
//URL: http://localhost:4300/lessthan?price=60000
router.get("/lessthan", (req, res) => {
  var price = req.query.price;
  console.log(price);
  Products.find({ productPrice: { $lte: price } })
    .then((data) => res.send(data))
    .catch(() => res.send({ status: "Something went wrong." }))
})

//Sorting by property
router.get("/sort", (req, res) => {
  var { orderby, order } = req.query;
  var sortObj = { [orderby]: order == "asc" ? 1 : -1 }
  console.log(sortObj);
  Products.find({}).sort(sortObj)
    .then((data) => res.send(data))
    .catch(() => res.send({ status: "Something Went Wrong" }))

})

//PAGINATION
//url== http://localhost:4300/products?page=1&limit=5
router.get("/paging", (req, res) => {
  var { page, limit } = req.query
  var skip = (page - 1) * 5
  Products.find({}).skip(skip).limit(limit)
    .then((data) => res.send(data))
    .catch(() => res.send({ status: "Something Went Wrong" }))

})


module.exports = router;
