// src/components/MockInterviewChat/MockInterviewChat.js
import React, { useState, useEffect } from 'react';
import { fetchChats, createChat, sendMessage } from '../../api/mockInterviewChatService'; // API 호출
import ChatList from './ChatList'; // 채팅 목록 컴포넌트
import ChatWindow from './ChatWindow'; // 채팅 윈도우 컴포넌트
import NewChatModal from './NewChatModal'; // 새로운 채팅 모달
import ExitConfirmationModal from './ExitConfirmationModal'; // 나가기 확인 모달

const MockInterviewChat = () => {
    const [chats, setChats] = useState([]);
    const [selectedChatIndex, setSelectedChatIndex] = useState(null);
    const [showNewChat, setShowNewChat] = useState(false);
    const [showExitConfirmation, setShowExitConfirmation] = useState(false);

    useEffect(() => {
        const loadChats = async () => {
            const data = await fetchChats();
            setChats(data);
        };
        loadChats();
    }, []);

    const handleChatClick = (index) => {
        setSelectedChatIndex(index);
    };

    const handleCreateChat = async (newChat) => {
        const createdChat = await createChat(newChat);
        setChats([...chats, createdChat]);
        setShowNewChat(false);
    };

    const handleSendMessage = async (message) => {
        if (selectedChatIndex !== null) {
            await sendMessage(chats[selectedChatIndex].id, message);
            // 메시지를 업데이트하는 로직 추가
        }
    };

    return (
        <div className="flex h-screen px-20 pt-20 pb-10">
            <ChatList chats={chats} onChatClick={handleChatClick} />
            <ChatWindow 
                chat={chats[selectedChatIndex]} 
                onSendMessage={handleSendMessage} 
            />
            {showNewChat && (
                <NewChatModal 
                    onCreateChat={handleCreateChat} 
                    onClose={() => setShowNewChat(false)} 
                />
            )}
            {showExitConfirmation && (
                <ExitConfirmationModal 
                    onExitChat={() => {/* Exit chat logic */}} 
                    onClose={() => setShowExitConfirmation(false)} 
                />
            )}
        </div>
    );
};

export default MockInterviewChat;
