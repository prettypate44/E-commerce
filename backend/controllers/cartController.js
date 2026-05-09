import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

// GET USER CART
export const getCart = async (req, res) => {
  let cart = await Cart.findOne({ user: req.user.id });

  if (!cart) {
    cart = await Cart.create({ user: req.user.id, cartItems: [] });
  }

  res.json(cart);
};

// ADD ITEM TO CART
export const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  const product = await Product.findById(productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  let cart = await Cart.findOne({ user: req.user.id });

  if (!cart) {
    cart = new Cart({
      user: req.user.id,
      cartItems: [],
    });
  }

  const itemIndex = cart.cartItems.findIndex(
    (item) => item.product.toString() === productId
  );

  if (itemIndex > -1) {
    cart.cartItems[itemIndex].quantity += quantity;
  } else {
    cart.cartItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
    });
  }

  await cart.save();

  res.json(cart);
};

// REMOVE ITEM FROM CART
export const removeFromCart = async (req, res) => {
  const { productId } = req.body;

  const cart = await Cart.findOne({ user: req.user.id });

  if (!cart) {
    return res.status(404).json({ message: "Cart not found" });
  }

  cart.cartItems = cart.cartItems.filter(
    (item) => item.product.toString() !== productId
  );

  await cart.save();

  res.json(cart);
};

// CLEAR CART
export const clearCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id });

  if (cart) {
    cart.cartItems = [];
    await cart.save();
  }

  res.json({ message: "Cart cleared" });
};