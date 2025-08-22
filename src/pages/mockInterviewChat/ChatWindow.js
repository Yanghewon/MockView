// src/components/MockInterviewChat/ChatWindow.js
import React from 'react';

const ChatWindow = ({ chat, onSendMessage }) => {
    return (
        <div className="w-2/3 bg-[#FDFDFF] p-4 border border-[#E1E2FF] rounded-[20px] ml-4 flex flex-col">
            {/* 채팅 내용 렌더링 */}
            {chat && (
                <>
                    <h2>{chat.companyName}</h2>
                    {/* 메시지 표시 및 입력 영역 */}
                </>
            )}
        </div>
    );
};

export default ChatWindow;
