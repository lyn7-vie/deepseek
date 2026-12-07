import { Webhook } from "svix";
import connectDB from "@/config/db";
import User from "@/models/User";
import { headers } from "next/headers";
import { NextRequest } from "next/dist/server/web/exports";

export async function POST(req) {
  const WH = new Webhook(process.env.Sign_Secret);
  const payLoad = await headers();
  const svixHeaders = {
    "svix-id": payLoad.get("svix-id"),
    "svix-timestamp": payLoad.get("svix-timestamp"),
    "svix-signature": payLoad.get("svix-signature"),
  };

  const Pay = await req.json();
  const body = JSON.stringify(Pay);
  const { data, type } = WH.verify(body, svixHeaders);

  const userdata = {
    _id: data.id,
    email: data.email_address[0].email_address,
    name: `${data.name}`,
    image: data.imageurl,
  };

  await connectDB();

  switch (type) {
    case "user.created":
      await User.create(userdata);
      break;

    case "user.updated":
      await User.findByIdAndUpdate(data.id, userdata);
      break;

    case "user.deleted":
      await User.findByIdAndDelete(data.id);
      break;

    default:
      break;
  }
  return NextRequest.json({ message: "Event Received." });
}
