import React from 'react';
import { Outlet } from 'react-router-dom';
import ChatList from '../features/ChatList';

const ChatLayout = () => {
  return (
    <div className="h-full min-h-0 w-full overflow-hidden bg-black text-white flex flex-col">
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[380px_1fr] overflow-hidden">
        <aside className="min-h-0 overflow-hidden border-r border-black/10 bg-[#0b0b0b]">
          <ChatList />
        </aside>
        <main className="min-h-0 overflow-hidden bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ChatLayout;

