// src/api/mockInterviewChatService.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/chats";

// 채팅 목록 가져오기
export const fetchChats = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

// 새로운 채팅 생성
export const createChat = async (chatData) => {
  const response = await axios.post(API_BASE_URL, chatData);
  return response.data;
};

// 메시지 전송
export const sendMessage = async (chatId, message) => {
  const response = await axios.post(
    `${API_BASE_URL}/${chatId}/messages`,
    message
  );
  return response.data;
};

// 기타 API 관련 함수 추가...
