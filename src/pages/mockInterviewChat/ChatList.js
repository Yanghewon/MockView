// src/components/MockInterviewChat/ChatList.js
import React from 'react';

const ChatList = ({ chats, onChatClick }) => {
    return (
        <div className="w-1/3 bg-[#FDFDFF] p-4 border border-[#E1E2FF] rounded-[20px]">
            {/* 채팅 목록 렌더링 */}
            {chats.map((chat, index) => (
                <div 
                    key={index} 
                    className="p-4 bg-white rounded-md shadow mb-4 cursor-pointer" 
                    onClick={() => onChatClick(index)}
                >
                    <h3>{chat.companyName}</h3>
                    <p>{chat.interviewDate}</p>
                </div>
            ))}
        </div>
    );
};

export default ChatList;
