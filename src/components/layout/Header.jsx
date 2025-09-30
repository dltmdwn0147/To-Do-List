import React from 'react';

import { IoChatbubbles } from "react-icons/io5"; // 챗봇 아이콘

const Header = () => {
    return (
        <div className='flex items-center gap-6 pl-4 pr-3'>
            <div className='text-3xl'><IoChatbubbles /></div>
            <input 
                type="text" 
                placeholder="챗봇에게 무엇이든 물어보세요..." 
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
        </div>
    );
};

export default Header;