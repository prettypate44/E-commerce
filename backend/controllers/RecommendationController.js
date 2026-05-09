import Product from "../models/Product.js";
import Order from "../models/Order.js";

// 1. RELATED PRODUCTS
export const getRelatedProducts = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
    }).limit(5);

    res.json(related);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. POPULAR PRODUCTS
export const getPopularProducts = async (req, res) => {
  try {
    const orders = await Order.find();

    const productCount = {};

    orders.forEach((order) => {
      order.orderItems.forEach((item) => {
        productCount[item.product] =
          (productCount[item.product] || 0) + item.quantity;
      });
    });

    const sorted = Object.entries(productCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const productIds = sorted.map((p) => p[0]);

    const products = await Product.find({
      _id: { $in: productIds },
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};