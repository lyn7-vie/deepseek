"use client";
import { createContext } from "react";
import { useUser } from "@clerk/nextjs";

export const Context = createContext();

export const useContext = () => {
  return useUser(Context);
};

export const ContextProvider = ({ children }) => {
  const { user } = useUser();
  const value = { user };
  return <Context.Provider value={value}>{children}</Context.Provider>;
};
