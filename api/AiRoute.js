export const maxDuration = 60;
import { getAuth } from "@clerk/nextjs/server";
import { timeStamp } from "node:console";
import OpenAI from "openai";
import connectDB from "@/config/db";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  baseURL: "https://api.deepseek.com",
  apiKey: process.env.DEEPSEEK_API_KEY,
});

export async function POST(req) {
  try {
    const { userId } = getAuth(req);

    const { chatId, prompt } = await req.json();

    if (!userId) {
      return NextResponse.json({
        success: false,
        message: "User not authenticated.",
      });
    }

    // find the chat document
    await connectDB();
    const data = await Chat.findOne({ userId, _id: chatId });

    // create a user message
    const userPrompt = {
      role: "user",
      content: prompt,
      timestamp: data.now(),
    };
    data.messages.push(userPrompt);

    // call the deepseek api
    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "deepseek-flash",
      store: true,
    });
    const message = completion.choices[0].message;
    message.timestamp = Date.now();
    data.messages.pust(message);
    data.save();
    return NextResponse.json({ success: true, data: message });
  } catch (error) {}
}
