// src/components/MockInterviewChat/NewChatModal.js
import React, { useState } from 'react';

const NewChatModal = ({ onCreateChat, onClose }) => {
    const [chatData, setChatData] = useState({ companyName: '', interviewDate: '', importance: '' });

    const handleChange = (e) => {
        setChatData({ ...chatData, [e.target.name]: e.target.value });
    };

    return (
        <div className="modal">
            {/* 모달 내용 */}
            <input name="companyName" onChange={handleChange} placeholder="회사명" />
            <input name="interviewDate" onChange={handleChange} placeholder="면접 날짜" />
            <button onClick={() => onCreateChat(chatData)}>생성하기</button>
            <button onClick={onClose}>닫기</button>
        </div>
    );
};

export default NewChatModal;
