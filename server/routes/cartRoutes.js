const express = require("express");
const upload = require("../middleware/uploadImage");
const Product = require("../model/Product");
const Cart = require("../model/Cart");
const router = express.Router();

router.post("/add", async (req, res) => {
  try {
    const { productId, quantity, userId } = req.body;

    let cart = await Cart.findOne({ userId });
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    if (!cart) {
      cart = new Cart({
        userId,
        items: [
          {
            productId,
            quantity,
            price: product.price,
          },
        ],
        total: product.price * quantity,
      });
      await cart.save();

      return res.status(200).json({
        message: "Product added to cart",
      });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId,
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
      //s added
    } else {
      cart.items.push({
        productId,
        name: product.name,
        description: product.description,
        image: product.image,
        quantity,
        price: product.price,
      });
    }
    cart.total = cart.items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );
    await cart.save();
    res.status(200).json({
      message: "Product added to cart",
    });
  } catch (err) {
    res.status(500).json({
      message: "server error",
      error: err,
    });
  }
});

router.get("/all", async (req, res) => {
  try {
    const items = await Cart.find().populate("items.productId");
    res.status(200).json({
      message: "All items",
      items,
    });
  } catch (err) {
    res.status(500).json({
      message: "server error",
      error: err,
    });
  }
});

router.put("/delete/:productId", async (req, res) => {
  try {
    const { productId } = req.params;
    const { userId } = req.body;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId,
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    if (cart.items[itemIndex].quantity > 1) {
      cart.items[itemIndex].quantity -= 1;
    } 
    else {
      cart.items.splice(itemIndex, 1);
    }

    cart.total = cart.items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    ); 
    await cart.save();

    res.json({
      message: "Cart updated",
      cart,
    });
  } catch (err) {
    res.status(500).json({
      message: "Server Error",
      error: err,
    });
  }
});

module.exports = router;
