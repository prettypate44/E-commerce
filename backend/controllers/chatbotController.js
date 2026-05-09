import OpenAI from "openai";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const chatbotResponse = async (req, res) => {
  const { message } = req.body;
  const userId = req.user?.id;

  const tools = [
    {
      type: "function",
      function: {
        name: "add_to_cart",
        description: "Add a product to user's cart",
        parameters: {
          type: "object",
          properties: {
            productName: { type: "string" },
            quantity: { type: "number" },
          },
          required: ["productName"],
        },
      },
    },
  ];

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a shopping assistant. You help users find and add products to cart.",
      },
      { role: "user", content: message },
    ],
    tools,
    tool_choice: "auto",
  });

  const msg = completion.choices[0].message;

  // TOOL CALL (add to cart)
  if (msg.tool_calls) {
    const toolCall = msg.tool_calls[0];
    const args = JSON.parse(toolCall.function.arguments);

    if (toolCall.function.name === "add_to_cart") {
      const product = await Product.findOne({
        name: { $regex: args.productName, $options: "i" },
      });

      if (!product) {
        return res.json({ reply: "Product not found." });
      }

      let cart = await Cart.findOne({ user: userId });

      if (!cart) {
        cart = new Cart({ user: userId, cartItems: [] });
      }

      const existing = cart.cartItems.find(
        (item) => item.product.toString() === product._id.toString()
      );

      if (existing) {
        existing.quantity += args.quantity || 1;
      } else {
        cart.cartItems.push({
          product: product._id,
          name: product.name,
          price: product.price,
          quantity: args.quantity || 1,
          image: product.image,
        });
      }

      await cart.save();

      return res.json({
        reply: `✅ ${product.name} added to cart!`,
        action: "added_to_cart",
      });
    }
  }

  // DEFAULT RESPONSE
  return res.json({
    reply: msg.content,
  });
};