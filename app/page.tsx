"use client";

import { useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import Sidebar from "@/components/Sidebar";
import Box from "@/components/Box";
import Message from "@/components/Message";

export default function Home() {
  const [expand, setExpand] = useState(false);
  const [message, setMessage] = useState([]);
  const [loading, setLoading] = useState(false);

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
              onClick={() => (expand ? setExpand(false) : setExpand(true))}
              className="rotate-180"
              src={assets.menu_icon}
              alt="Menu"
            />

            <Image className="opacity-70" src={assets.chat_icon} alt="Chat" />
          </div>

          {message.length == 0 ? (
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
            <div>
              <Message role="user" content="What is Next.js" />
            </div>
          )}

          <Box loading={loading} setLoading={setLoading} />

          {/* Footer */}
          <p className="text-xs absolute bottom-1 text-gray-500">
            AI generated, for informational purposes only
          </p>
        </div>
      </div>
    </div>
  );
}

// IDvJXxyFMFK9mjMS //password
// mongodb+srv://<db_username>:<db_password>@deepseek.t1lpyxk.mongodb.net/
