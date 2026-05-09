import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const chatWithAI = async (message, products = []) => {
  const productContext = products
    .map(p => `${p.name} - ₦${p.price}`)
    .join("\n");

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `
You are a helpful e-commerce shopping assistant.

Available products:
${productContext}

Rules:
- Recommend products when relevant
- Suggest cheap or expensive items based on user request
- Be short and helpful
        `,
      },
      { role: "user", content: message },
    ],
  });

  return completion.choices[0].message.content;
};