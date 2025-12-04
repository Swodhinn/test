'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  MoreHorizontal, 
  Phone, 
  Video, 
  Paperclip, 
  Send, 
  Smile,
  Check,
  CheckCheck,
  ArrowLeft
} from 'lucide-react';

const CONVERSATIONS = [
  {
    id: 1,
    name: "Linear",
    avatar: "L",
    status: "online",
    role: "Company",
    lastMessage: "The design concepts look absolutely stunning. When can we review?",
    time: "10:42 AM",
    unread: 2,
    isTyping: false
  },
  {
    id: 2,
    name: "Sarah Lee",
    avatar: "SL",
    status: "offline",
    role: "Frontend Engineer",
    lastMessage: "I've updated the repository with the latest changes.",
    time: "Yesterday",
    unread: 0,
    isTyping: false
  },
  {
    id: 3,
    name: "Apple Design Team",
    avatar: "A",
    status: "online",
    role: "Hiring Team",
    lastMessage: "We'd love to schedule a follow-up interview for the Creative Director role.",
    time: "2 days ago",
    unread: 0,
    isTyping: true
  }
];

const MOCK_MESSAGES = [
  {
    id: 1,
    senderId: 'other',
    text: "Hi Jane, thanks for sharing your portfolio. The work you did for Vercel is impressive.",
    time: "10:30 AM",
    status: 'read'
  },
  {
    id: 2,
    senderId: 'me',
    text: "Thank you! I really enjoyed working on that project. It challenged me to think deeply about developer experience.",
    time: "10:32 AM",
    status: 'read'
  },
  {
    id: 3,
    senderId: 'other',
    text: "That's exactly what we're looking for. We have a new initiative coming up that aligns perfectly with your skills.",
    time: "10:35 AM",
    status: 'read'
  },
  {
    id: 4,
    senderId: 'other',
    text: "The design concepts look absolutely stunning. When can we review?",
    time: "10:42 AM",
    status: 'delivered'
  }
];

export function MessagesInterface() {
  const [selectedId, setSelectedId] = useState<number | null>(1);
  const [messageInput, setMessageInput] = useState('');
  
  const selectedConversation = CONVERSATIONS.find(c => c.id === selectedId);

  return (
    <div className="flex h-[calc(100vh-8rem)] bg-white rounded-3xl border border-black/5 overflow-hidden shadow-2xl shadow-black/5">
      {/* Sidebar List */}
      <div className={`w-full md:w-80 lg:w-96 border-r border-black/5 flex flex-col bg-[#fafafa] ${selectedId ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-6 border-b border-black/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-light tracking-tight">Messages</h2>
            <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors">
              <MoreHorizontal className="w-5 h-5 text-black/40" />
            </button>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/30" />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full bg-white border border-black/5 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-black/10 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {CONVERSATIONS.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedId(conv.id)}
              className={`w-full p-3 rounded-2xl flex items-start gap-3 transition-all duration-200 ${
                selectedId === conv.id 
                  ? 'bg-white shadow-lg shadow-black/5 ring-1 ring-black/5' 
                  : 'hover:bg-white hover:shadow-sm'
              }`}
            >
              <div className="relative">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium ${
                  selectedId === conv.id ? 'bg-black text-white' : 'bg-white border border-black/5 text-black'
                }`}>
                  {conv.avatar}
                </div>
                {conv.status === 'online' && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                )}
              </div>
              
              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between mb-0.5">
                  <span className={`font-medium text-sm ${selectedId === conv.id ? 'text-black' : 'text-black/80'}`}>
                    {conv.name}
                  </span>
                  <span className="text-[10px] text-black/40">{conv.time}</span>
                </div>
                <p className={`text-xs line-clamp-1 ${selectedId === conv.id ? 'text-black/60' : 'text-black/40'}`}>
                  {conv.isTyping ? <span className="text-black/60 italic">Typing...</span> : conv.lastMessage}
                </p>
              </div>

              {conv.unread > 0 && (
                <div className="min-w-[18px] h-[18px] bg-black text-white text-[10px] font-medium rounded-full flex items-center justify-center px-1">
                  {conv.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      {selectedConversation ? (
        <div className={`flex-1 flex flex-col bg-white ${!selectedId ? 'hidden md:flex' : 'flex'}`}>
          {/* Header */}
          <header className="p-6 border-b border-black/5 flex items-center justify-between bg-white/80 backdrop-blur-md z-10">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSelectedId(null)}
                className="md:hidden p-2 -ml-2 hover:bg-black/5 rounded-full transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm font-medium">
                {selectedConversation.avatar}
              </div>
              <div>
                <h3 className="font-medium text-black flex items-center gap-2">
                  {selectedConversation.name}
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                </h3>
                <p className="text-xs text-black/40">{selectedConversation.role}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-full hover:bg-black/5 text-black/40 hover:text-black transition-colors">
                <Phone className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-full hover:bg-black/5 text-black/40 hover:text-black transition-colors">
                <Video className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-full hover:bg-black/5 text-black/40 hover:text-black transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
            <div className="flex justify-center">
              <span className="px-3 py-1 bg-black/5 rounded-full text-[10px] font-medium text-black/40 uppercase tracking-widest">
                Today
              </span>
            </div>
            
            {MOCK_MESSAGES.map((msg) => {
              const isMe = msg.senderId === 'me';
              return (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id}
                  className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[70%] ${isMe ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                    <div 
                      className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        isMe 
                          ? 'bg-black text-white rounded-tr-none' 
                          : 'bg-white border border-black/5 text-black rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <div className="flex items-center gap-1.5 px-1">
                      <span className="text-[10px] text-black/30 font-medium">{msg.time}</span>
                      {isMe && (
                        msg.status === 'read' ? <CheckCheck className="w-3 h-3 text-black" /> : <Check className="w-3 h-3 text-black/30" />
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Input Area */}
          <div className="p-4 md:p-6 border-t border-black/5 bg-white">
            <div className="relative flex items-end gap-2 bg-[#fafafa] p-2 rounded-3xl border border-black/5 focus-within:border-black/20 focus-within:ring-4 focus-within:ring-black/5 transition-all duration-300">
              <button className="p-3 rounded-full hover:bg-black/5 text-black/40 hover:text-black transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              
              <textarea
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Type a message..."
                rows={1}
                className="flex-1 bg-transparent border-none focus:ring-0 p-3 min-h-[44px] max-h-32 resize-none text-sm text-black placeholder-black/30"
                style={{ height: '44px' }}
              />
              
              <div className="flex items-center gap-1">
                <button className="p-3 rounded-full hover:bg-black/5 text-black/40 hover:text-black transition-colors">
                  <Smile className="w-5 h-5" />
                </button>
                <button 
                  className={`p-3 rounded-full transition-all duration-300 ${
                    messageInput.trim() 
                      ? 'bg-black text-white shadow-lg shadow-black/20 scale-100' 
                      : 'bg-black/5 text-black/20 scale-90'
                  }`}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 hidden md:flex flex-col items-center justify-center bg-[#fafafa] text-center p-8">
          <div className="w-20 h-20 bg-white border border-black/5 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-black/5">
            <Send className="w-8 h-8 text-black/20" />
          </div>
          <h3 className="text-xl font-light text-black mb-2">Your Messages</h3>
          <p className="text-black/40 max-w-xs mx-auto">
            Select a conversation from the list to view your message history.
          </p>
        </div>
      )}
    </div>
  );
}

