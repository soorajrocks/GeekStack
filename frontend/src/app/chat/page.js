"use client";

import React, { useState, useEffect, useRef } from 'react';
import ProfileCard from "./profileCard";
import socket from "../lib/socket";

import { 
  MessageSquare, 
  Settings, 
  Menu, 
  Search,  
  Send, 
  Bell
} from 'lucide-react';

export default function ChatInterface() {

  const [user,setUser] = useState(null)
  const [activeView, setActiveView] = useState("messages");
  const [chats, setChats] = useState([]);

  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [uploading, setUploading] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {

    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

  }, []);

  const handleUserUpdate = (updatedUser) => {
  setUser(updatedUser);
  localStorage.setItem("user", JSON.stringify(updatedUser));
};
  // Simple state to track the active chat
const [activeChat, setActiveChat] = useState(null);
const selectedChat = chats.find(c => c.id === activeChat);

useEffect(() => {
  if (!user) return;

  socket.connect();
  socket.emit("join", user.id);

  const handleReceiveMessage = (message) => {
    if (!conversation?._id || message.conversationId !== conversation._id) return;
    setMessages((prev) => [...prev, message]);
  };

  socket.on("receive_message", handleReceiveMessage);

  return () => {
    socket.off("receive_message", handleReceiveMessage);
    socket.disconnect();
  };
}, [user, conversation?._id]);

useEffect(() => {
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/auth/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch users");
      }

      const currentUser = JSON.parse(localStorage.getItem("user"));

      const formattedUsers = data.users
        .filter((u) => u.email !== currentUser?.email)
        .map((u) => ({
          id: u._id,
          name: `${u.firstName} ${u.lastName}`,
          bio: u.bio || "No bio available",
          message: u.lastMessage || "",
          time: u.time || "",
        }));

      setChats(formattedUsers);

    } catch (err) {
      console.error("Error fetching users:", err.message);
    }
  };

  fetchUsers();
}, []);


const openChat = (chat) => {
  const tokenUser = JSON.parse(localStorage.getItem("user") || "{}");

  if (!tokenUser.id) return;

  const conversationId = [tokenUser.id, chat.id].sort().join("_");

  setConversation({
    _id: conversationId,
    senderId: tokenUser.id,
    receiverId: chat.id,
  });
  setShowProfile(false);
  setMessages([]);
  fetchMessages(conversationId);
};

const toggleProfile = () => {
  setShowProfile((prev) => !prev);
};

const openFilePicker = () => {
  if (!conversation?._id || !selectedChat) return;
  fileInputRef.current?.click();
};

const handleFileChange = async (event) => {
  const file = event.target.files?.[0];
  if (!file || !conversation?._id || !selectedChat) return;

  setUploading(true);

  try {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:5000/api/upload/file", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Upload failed");
    }

    const tokenUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (!tokenUser.id) return;

    const messageRes = await fetch("http://localhost:5000/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        conversationId: conversation._id,
        receiverId: selectedChat.id,
        message: "",
        fileUrl: data.fileUrl,
      }),
    });

    const messageData = await messageRes.json();

    if (!messageRes.ok) {
      throw new Error(messageData.message || "Message send failed");
    }

    setMessages((prev) => [...prev, messageData.message]);
  } catch (err) {
    console.error("Upload failed:", err.message);
  } finally {
    setUploading(false);
    event.target.value = "";
  }
};

// ---------------- FETCH MESSAGES ----------------
  const fetchMessages = async (conversationId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/messages/${conversationId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setMessages(data.messages);
    } catch (err) {
      console.error(err.message);
    }
  };

  // ---------------- SEND MESSAGE ----------------
  const sendMessage = async () => {
    if (!text.trim()) return;
    if (!conversation?._id || !selectedChat) return;

  const tokenUser = JSON.parse(localStorage.getItem("user") || "{}");
  if (!tokenUser.id) return;

  const res = await fetch("http://localhost:5000/api/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify({
      conversationId: conversation._id,
      receiverId: selectedChat.id,
      message: text,
    }),
  });

  const data = await res.json();

  if (res.ok) {
    setMessages((prev) => [...prev, data.message]);
    setText("");
  }
};
  return (
    <div className="flex min-h-screen w-full bg-gray-100 text-slate-800 font-sans antialiased">
      
      {/* 1. LEFT SIDEBAR */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between p-4 hidden md:flex">
        <div>
          {/* Logo & Menu Header */}
          <div className="flex items-center gap-3 mb-8 px-2">
            <Menu className="w-5 h-5 text-slate-500 cursor-pointer" />
            <div className="flex items-center gap-2 w-[153px] h-[66px]">
              <img src='icon.svg'/>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <button
              onClick={() => setActiveView("messages")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeView === "messages"
                  ? "bg-emerald-800 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Message</span>
            </button>
            <button
              onClick={() => setActiveView("settings")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeView === "settings"
                  ? "bg-emerald-800 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </nav>
        </div>

        {/* Upgrade Card Promotion */}
        <div className="bg-emerald-950 text-white p-4 rounded-2xl relative overflow-hidden shadow-sm">
          <div className="absolute -top-6 -right-6 w-16 h-16 bg-emerald-800 rounded-full opacity-40"></div>
          <div className="w-8 h-8 bg-emerald-800 rounded-lg flex items-center justify-center mb-3">
            <MessageSquare className="w-4 h-4 text-emerald-400" />
          </div>
          <h4 className="font-semibold text-sm mb-1">Get Unlimited Access and feel free</h4>
          <p className="text-xs text-emerald-300 mb-4">Subscription Keeps Going And Going, And Going...</p>
          <button className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs rounded-lg transition-colors">
            Subscribe Now
          </button>
        </div>
      </aside>

      <div className="flex-1 ml-10 flex flex-col h-screen overflow-hidden">

        <div className=" border-b border-slate-200 bg-white flex items-center justify-between px-6 py-2">
        <h1 className="text-2xl font-bold">Message</h1>
        <div className="relative">
        <Search className="absolute right-3 top-3 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search candidate, vacancy, etc..."
          className="w-80 pl-10 pr-4 py-2 bg-gray-100 rounded-sm "
        />
      </div>
       <div className="relative flex items-center gap-4">
        <button
          type="button"
          onClick={() => setShowNotifications((prev) => !prev)}
          className="relative p-1 rounded-full hover:bg-slate-100"
        >
          <Bell className="w-5 h-5 cursor-pointer" />
          <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-rose-500" />
        </button>

        {showNotifications && (
          <div className="absolute right-0 top-10 w-72 bg-white border border-slate-200 rounded-2xl shadow-lg p-3 text-sm text-slate-700 z-20">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-semibold">Notifications</span>
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Close
              </button>
            </div>
            <div className="space-y-2">
              {selectedChat ? (
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">New activity</p>
                  <p className="mt-1 text-sm text-slate-900">{selectedChat.name} sent a message.</p>
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 p-3 text-slate-500">
                  No notifications available.
                </div>
              )}
            </div>
          </div>
        )}

      <div className="w-10 h-10 rounded-full bg-slate-300"></div>
    </div>
    </div>
        
    {activeView === "messages" ? (
      <div className="flex flex-1 w-full overflow-hidden min-h-0">
      {/* 2. CHAT LIST COLUMN */}
      <section className="w-[350px] bg-white border-r border-slate-200 flex flex-col min-h-0">
        {/* Search Header */}
        <div className="p-4 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full pl-9 pr-4 py-2 bg-slate-100 border border-transparent rounded-lg text-sm focus:outline-none focus:border-slate-300 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Quick Filter Tabs */}
        <div className="flex gap-6 px-4 py-2 border-b border-slate-100 text-sm font-medium text-slate-500">
          <button className="text-slate-900 border-b-2 border-slate-900 pb-2 px-1">All</button>
          <button className="hover:text-slate-900 pb-2 px-1">Unread</button>
          <button className="hover:text-slate-900 pb-2 px-1">General</button>
        </div>

        {/* Scrollable Conversations List */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
          {chats.map((chat) => (
            <div 
              key={chat.id} 
              onClick={() => {
                setActiveChat(chat.id);
                openChat(chat);
              }}
              className={`flex  gap-3 items-center p-4 cursor-pointer transition-colors ${
                activeChat === chat.id ? 'bg-slate-50 border-l-4 border-emerald-700' : 'hover:bg-slate-50'
              }`}
            >
              <div className="w-10 h-10 rounded-full flex-shrink-0 bg-slate-200 flex items-center justify-center text-slate-600 text-sm font-semibold">
                {chat.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <h3 className={`text-sm truncate ${activeChat === chat.id ? 'font-semibold text-slate-900' : 'text-slate-800'}`}>
                    {chat.name}
                  </h3>
                  <span className="text-xs text-slate-400 whitespace-nowrap">{chat.time}</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{chat.message}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CHAT AREA WINDOW */}
      <main className="flex-1 flex flex-col bg-white min-h-0">
        
        {/* Header Bar */}
        <header className="h-16 border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-sm font-semibold relative">
              {selectedChat?.name?.charAt(0) || "U"}
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                 {selectedChat?.name || "Select a chat"}
              </h2>
              <p className="text-xs text-emerald-600 font-medium">Online</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={toggleProfile}
              disabled={!selectedChat}
              className="px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-xs font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              {showProfile ? "Hide Profile" : "View Profile"}
            </button>
          </div>
        </header>

        {/* Message Thread History */}
        {showProfile && selectedChat ? (
          <div className="p-6 bg-slate-50 border-b border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">{selectedChat.name}</h3>
            <p className="text-sm text-slate-600">{selectedChat.bio}</p>
          </div>
        ) : null}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
          {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${
                      msg.senderId === user?.id
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`px-4 py-2 rounded-xl text-sm ${
                        msg.senderId === user?.id
                          ? "bg-emerald-800 text-white"
                          : "bg-white border"
                      }`}
                    >
                      {msg.fileUrl ? (
                        <a
                          href={msg.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sky-600 underline"
                        >
                          Download file
                        </a>
                      ) : (
                        msg.message
                      )}
                    </div>
                  </div>
                ))}
         </div>

        {/* Messaging Input Footer */}
        <footer className="p-4 bg-white border-t border-slate-200 flex items-center justify-between gap-3 ">
          <div className='w-100'>
            <input 
              type="text" 
              placeholder="Type your message here..." 
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-300 focus:bg-white transition-all"
            />
            {/* <button className="absolute right-3 top-2.5 p-1 text-slate-400 hover:text-slate-600 transition-colors">
              <Paperclip className="w-4 h-4" />
            </button> */}
          </div>
          <div className='flex gap-3'>
          <input
            ref={fileInputRef}
            type="file"
            accept="*/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={openFilePicker}
            disabled={!conversation?._id || uploading}
            className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-xs font-semibold rounded-xl text-slate-700 transition-colors whitespace-nowrap disabled:opacity-50"
          >
            {uploading ? "Uploading..." : "Upload files"}
          </button>
          
          <button 
          onClick={sendMessage}
          className="p-3 bg-emerald-800 hover:bg-emerald-950 text-white rounded-xl shadow-sm transition-colors">
            <Send className="w-4 h-4" />
          </button>
          </div>
        </footer>


      </main>
      </div>
      ) : (
  <div className="flex-1 overflow-y-auto bg-slate-50 p-6">
    <ProfileCard user={user} onUpdate={handleUserUpdate} />
  </div>
)
}

      </div>
    </div>
  );
}