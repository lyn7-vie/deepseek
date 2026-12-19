import React, { useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import toast from "react-hot-toast";
import axios from "axios";
import { useAppContext } from "@/context/Context";

const Box = ({ loading, setLoading }) => {
  const [prompt, setPrompt] = useState("");
  const { user, chat, setChats, selectchat, setselectChat } = useAppContext();

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendPrompt(e);
    }
  };

  const sendPrompt = async (e) => {
    e.preventDefault();

    const promptCopy = prompt.trim();

    try {
      if (!user) return toast.error("Login to prompt.");
      if (loading) return toast.error("Wait for the previous prompt.");
      if (!selectchat) return toast.error("Please select a chat first.");
      if (!promptCopy) return;

      setLoading(true);
      setPrompt("");

      const userPrompt = {
        role: "user",
        content: promptCopy,
        timestamp: Date.now(),
      };

      // Update chats array
      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat._id === selectchat._id
            ? {
                ...chat,
                messages: [...(chat.messages || []), userPrompt],
              }
            : chat,
        ),
      );

      // Update selected chat
      setselectChat((prev) => {
        if (!prev) return prev;

        return {
          ...prev,
          messages: [...(prev.messages || []), userPrompt],
        };
      });

      const { data } = await axios.post("/api/chat/ai", {
        chatId: selectchat._id,
        prompt: promptCopy,
      });

      if (data.success) {
        const assistantMessage = {
          role: "assistant",
          content: data.data.content,
          timestamp: Date.now(),
        };

        setChats((prevChats) =>
          prevChats.map((chat) =>
            chat._id === selectchat._id
              ? {
                  ...chat,
                  messages: [...chat.messages, assistantMessage],
                }
              : chat,
          ),
        );

        setselectChat((prev) => {
          if (!prev) return prev;

          return {
            ...prev,
            messages: [...prev.messages, assistantMessage],
          };
        });
      } else {
        toast.error(data.message);
        setPrompt(promptCopy);
      }
    } catch (error) {
      toast.error(error.message);
      setPrompt(promptCopy);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={sendPrompt}
      className={`w-full ${selectchat?.messages.length > 0 ? "max-w-3xl" : "max-w-2xl"} 
      bg-[#404045] p-4 rounded-3xl mt-4 transition-all`}
    >
      <textarea
        onKeyDown={handleKeyDown}
        className="outline-none w-full resize-none overflow-hidden wrap-break-word bg-transparent"
        rows={2}
        placeholder="Enter your prompt here..."
        required
        onChange={(e) => setPrompt(e.target.value)}
        value={prompt}
      />

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-3">
          <p
            className="flex items-center gap-2 text-white/50 text-sm border border-gray-300 
          px-2 py-1 rounded-full cursor-pointer hover:bg-gray-500 transition"
          >
            <Image
              className="h-5"
              src={assets.deepthink_icon}
              alt="DeepThink Icon"
            />
            DeepThink
          </p>
          <p
            className="flex items-center gap-2 text-white/50 text-sm border border-gray-300 
          px-2 py-1 rounded-full cursor-pointer hover:bg-gray-500 transition"
          >
            <Image className="h-5" src={assets.search_icon} alt="Search Icon" />
            Search
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Image
            className="w-4 cursor-pointer"
            src={assets.pin_icon}
            alt="Pin Icon"
          />
          <button
            className={`${prompt ? "bg-primary" : "bg-[#71717a]"} rounded-full p-2 cursor-pointer`}
          >
            <Image
              className="w-3.5 aspect-square"
              src={prompt ? assets.arrow_icon : assets.arrow_icon_dull}
              alt="arrow"
            />
          </button>
        </div>
      </div>
    </form>
  );
};

export default Box;
