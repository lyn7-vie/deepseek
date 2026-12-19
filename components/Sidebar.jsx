import React from "react";
import { useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import { useClerk, UserButton } from "@clerk/nextjs";
import Chat from "/Chat";
import { useAppContext } from "@/context/Context";

const Sidebar = ({ expand, setExpand }) => {
  const { openSignIn } = useClerk();
  const { user, chats, createNewChat } = useAppContext();
  const [openMenu, setOpenMenu] = useState({ id: 0, open: false });
  return (
    <div
      className={`flex flex-col justify-between h-screen bg-[#0A0A0A] 
        pt-7 transition-all z-50 max-md:absolute max-md:h-screen 
        ${expand ? "p-4 w-64" : "md:w-20 w-0 max-md:overflow-hidden"}`}
    >
      <div>
        <div
          className={`flex ${
            expand ? "flex-row gap-10" : "flex-col gap-8 items-center"
          }`}
        >
          <Image
            className={`${expand ? "w-32" : "w-10"}`}
            src={expand ? assets.logo_text : assets.logo_icon}
            alt="Logo"
            width={128}
            height={40}
          />

          <div
            onClick={() => setExpand(!expand)}
            className="group relative flex items-center justify-center
              hover:bg-gray-500/20 transition-all duration-300 
              h-9 w-9 aspect-square rounded-lg cursor-pointer"
          >
            <Image
              src={assets.menu_icon}
              alt="Menu"
              width={28}
              height={28}
              className="md:hidden"
            />

            <Image
              src={expand ? assets.sidebar_close_icon : assets.sidebar_icon}
              alt="Toggle Sidebar"
              width={28}
              height={28}
              className="hidden md:block w-7"
            />

            <div
              className={`absolute w-max text-xs text-white 
                bg-black/80 px-2 py-2 rounded-md opacity-0 
                group-hover:opacity-100 transition
                ${
                  expand ? "left-1/2 -translate-x-1/2 top-12" : "-top-12 left-0"
                }`}
            >
              {expand ? "Close Sidebar" : "Open Sidebar"}

              <div
                className={`w-3 h-3 absolute bg-black rotate-45
                  ${
                    expand
                      ? "left-1/2 -top-1.5 -translate-x-1/2"
                      : "left-4 -bottom-1.5"
                  }`}
              ></div>
            </div>
          </div>
        </div>

        <button
          onClick={createNewChat}
          className={`mt-8 flex items-center justify-center cursor-pointer
            ${
              expand
                ? "bg-primary hover:opacity-90 rounded-2xl gap-2 p-2.5 w-max"
                : "group relative h-9 w-9 mx-auto hover:bg-gray-500/30 rounded-lg"
            }`}
        >
          <Image
            className={expand ? "w-6" : "w-7"}
            src={expand ? assets.chat_icon : assets.chat_icon_dull}
            alt="New Chat"
            width={28}
            height={28}
          />

          {!expand && (
            <div
              className="absolute w-max -top-12 -right-12 
                opacity-0 group-hover:opacity-100 transition
                bg-black text-white text-sm px-3 py-2 
                rounded-lg shadow-lg pointer-events-none"
            >
              New chat
              <div
                className="w-3 h-3 absolute bg-black rotate-45 
                  left-4 -bottom-1.5"
              ></div>
            </div>
          )}

          {expand && <p className="text-white font-medium">New chat</p>}
        </button>

        <div
          className={`mt-8 text-white/25 text-sm ${
            expand ? "block" : "hidden"
          }`}
        >
          <p className="my-1">Recents</p>
          {chats.map((chat, index) => (
            <Chat
              key={index}
              name={chat.name}
              id={chat._id}
              openMenu={openMenu}
              setOpenMenu={setOpenMenu}
            />
          ))}
        </div>
      </div>

      <div
        onClick={user ? null : openSignIn}
        className={`flex items-center gap-3 p-2 mb-4 cursor-pointer
          ${expand ? "hover:bg-white/10 rounded-lg" : "justify-center w-full"}`}
      >
        {user ? (
          <UserButton />
        ) : (
          <Image src={assets.profile_icon} alt="Profile" className="w-7" />
        )}

        {expand && <p className="text-white text-sm font-medium">Profile</p>}
      </div>
    </div>
  );
};

export default Sidebar;
