import React, { useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";

const Box = ({ loading, setLoading }) => {
  const [prompt, setPrompt] = useState("");
  return (
    <form
      className={`w-full ${false ? "max-w-3xl" : "max-w-2xl"} 
      bg-[#404045] p-4 rounded-3xl mt-4 transition-all`}
    >
      <textarea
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
