"use client";
import {
  createContext,
  useContext as useReactContext,
  useEffect,
  useState,
} from "react";
import { useAuth, useUser } from "@clerk/nextjs";
import axios from "axios";
import toast from "react-hot-toast";

export const Context = createContext();

export const useAppContext = () => {
  return useReactContext(Context);
};

export const ContextProvider = ({ children }) => {
  const { user } = useUser();
  const { getToken } = useAuth();

  const [chat, setChats] = useState([]);
  const [selectchat, setselectChat] = useState(null);

  const createNewChat = async () => {
    try {
      if (!user) return null;
      const token = await getToken();
      await axios.post(
        "/api/chat/create",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      await fetchUserChat();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const fetchUserChat = async () => {
    try {
      if (!user) return;
      const token = await getToken();
      const { data } = await axios.get("/api/chat/get", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setChats(data.data);

        if (data.data.length === 0) {
          await createNewChat();
        } else {
          const sorted = [...data.data].sort(
            (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
          );
          setChats(sorted);
          setselectChat(sorted[0]);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) {
      fetchUserChat();
    }
  }, [user]);

  const value = {
    user,
    chat,
    setChats,
    selectchat,
    setselectChat,
    fetchUserChat,
    createNewChat,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};
