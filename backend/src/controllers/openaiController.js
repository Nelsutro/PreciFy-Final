import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";
import Query from "../models/query.model.js";

let openai;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
} else {
  console.error("no se encuentra la api key");
}

export async function askAI(req, res) {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ error: "La pregunta es requerida" });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: question }],
    });

    const answer = completion.choices[0].message.content;

    const newQuery = new Query({ question, answer });
    await newQuery.save();

    res.json({ question, answer });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getHistory(req, res) {
  try {
    const queries = await Query.find().sort({ createdAt: -1 });
    res.json(queries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}