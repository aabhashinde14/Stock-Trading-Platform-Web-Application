// const { model} = require("mongoose");

// const {OrdersSchema}= require('../schemas/OrdersSchemas');

// const OrdersModel = new model("Order", OrdersSchema);

// module.exports= {OrdersModel};

const mongoose = require("mongoose");

const OrdersSchema = new mongoose.Schema({
  name: String,
  qty: Number,
  price: Number,
  mode: String,
});

const OrdersModel = mongoose.model("order", OrdersSchema);

module.exports = OrdersModel;