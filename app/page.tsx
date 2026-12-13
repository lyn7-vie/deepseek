"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import Sidebar from "@/components/Sidebar";
import Box from "@/components/Box";
import Message from "@/components/Message";
import { useAppContext } from "@/context/Context";

export default function Home() {
  const [expand, setExpand] = useState(false);
  const [loading, setLoading] = useState(false);

  const { selectchat } = useAppContext();

  const container = useRef<HTMLDivElement | null>(null);

  const messages = selectchat?.messages || [];

  return (
    <div>
      <div className="flex h-screen">
        <Sidebar expand={expand} setExpand={setExpand} />

        <div
          className="flex-1 flex flex-col items-center justify-center 
          px-4 pb-8 bg-[#292a2d] text-white relative"
        >
          <div
            className="md:hidden absolute px-4 top-6 flex items-center
            justify-between w-full"
          >
            <Image
              onClick={() => setExpand((prev) => !prev)}
              className="rotate-180 cursor-pointer"
              src={assets.menu_icon}
              alt="Menu"
            />

            <Image className="opacity-70" src={assets.chat_icon} alt="Chat" />
          </div>

          {messages.length === 0 ? (
            <>
              <div className="flex flex-col items-center justify-center gap-4">
                <Image src={assets.logo_icon} alt="Logo" className="h-16" />

                <p className="text-2xl font-medium">Welcome to the chat!</p>
              </div>

              <p className="text-sm mt-2">
                Start a new conversation or select an existing one.
              </p>
            </>
          ) : (
            <div
              ref={container}
              className="relative flex flex-col 
              items-center justify-start w-full 
              mt-20 max-h-screen overflow-y-auto"
            >
              <p
                className="fixed top-8 border border-transparent 
              hover:border-gray-500/50 py-1 px-2 rounded-lg font-semibold mb-6"
              >
                {selectchat.name}
              </p>
              {messages.map(
                (
                  msg: {
                    _id?: string;
                    role: string;
                    content: string;
                  },
                  index: number,
                ) => (
                  <Message
                    key={msg._id || index}
                    role={msg.role}
                    content={msg.content}
                  />
                ),
              )}
              {loading && (
                <div className="flex gap-4 max-w-3xl w-full py-3">
                  <Image
                    className="h-9 w-9 p-1 border border-white/15
                    rounded-full"
                    src={assets.logo_icon}
                    alt="logo"
                  />
                  <div className="loader flex justify-center items-center gap-1">
                    <div className="w-1 h-1 rounded-full bg-white animate-bounce"></div>
                    <div className="w-1 h-1 rounded-full bg-white animate-bounce"></div>
                    <div className="w-1 h-1 rounded-full bg-white animate-bounce"></div>
                  </div>
                </div>
              )}
            </div>
          )}

          <Box loading={loading} setLoading={setLoading} />

          <p className="text-xs absolute bottom-1 text-gray-500">
            AI generated, for informational purposes only
          </p>
        </div>
      </div>
    </div>
  );
}
