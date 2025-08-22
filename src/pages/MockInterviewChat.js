import React, { useState, useEffect, useRef, useCallback } from "react";
import { useLocation } from "react-router-dom";
import Play from "../assets/images/Play.png";
import NewChat from "../assets/images/NewChat.png";
import X_Circle from "../assets/images/X_Circle.png";
import Up from "../assets/images/Up.png";
import Profile_Man from "../assets/images/Profile_Man.png";
import Info from "../assets/images/Info.png";
import MaleUser from "../assets/images/MaleUser.png";
import HappyCloud from "../assets/images/HappyCloud.png";
import api from "./api";

const MockInterviewChat = () => {
  const location = useLocation();
  const initialRoomId = location.state?.roomId || null;
  const [chats, setChats] = useState([]);
  const [newChat, setNewChat] = useState({ companyName: "" });
  const [showNewChat, setShowNewChat] = useState(false);
  const [messagesByChat, setMessagesByChat] = useState({});
  const [userMessage, setUserMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedChatIndex, setSelectedChatIndex] = useState(null);
  const [selectedChatId, setSelectedChatId] = useState(initialRoomId);
  const [showEndMessage, setShowEndMessage] = useState(false);
  const [showExitConfirmation, setShowExitConfirmation] = useState(false);
  const [profileData, setProfileData] = useState({ fullName: "홍길동" });
  const [questionList, setQuestionList] = useState([]);
  const maxQuestions = 10;
  const messagesEndRef = useRef(null);

  // 채팅방 목록 가져오기
  const fetchChats = useCallback(async () => {
    try {
      const { data } = await api.get("/api/v1/consulting/room");
      const content = data.data.content;
      setChats(content);
    } catch (error) {
      console.error("채팅 데이터를 가져오는 중 오류 발생:", error);
    }
  }, []);

  // 사용자 프로필 데이터 가져오기
  useEffect(() => {
    const fn = async () => {
      const response = await api.get("/api/v1/user/my-page");
      const data = response.data.data;
      const user = {
        fullName: data.name,
        email: data.email,
        phoneNumber: data.phoneNumber,
        profileUrl: data.profileUrl,
      };
      setProfileData(user);
    };
    fn();
  }, []);

  // 초기화 시 채팅과 질문 가져오기
  useEffect(() => {
    fetchChats();
    fetchQuestions();
  }, [fetchChats]);

  // 화면 맨 아래로 스크롤 유지
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messagesByChat, selectedChatId]);

  // 하드코딩된 질문 로딩
  const fetchQuestions = () => {
    const questions = [
      { id: 1, text: "자신을 간단히 소개해 주세요." },
      { id: 2, text: "최근 프로젝트에서 맡은 역할은 무엇인가요?" },
      { id: 3, text: "가장 큰 성과라고 생각하는 경험은 무엇인가요?" },
      { id: 4, text: "어떤 기술을 주로 사용하나요?" },
      { id: 5, text: "앞으로 5년 내 목표는 무엇인가요?" },
      { id: 6, text: "가장 도전적이었던 경험은 무엇인가요?" },
      { id: 7, text: "팀에서 갈등 상황을 어떻게 해결하나요?" },
      { id: 8, text: "본인의 약점은 무엇이라고 생각하나요?" },
      { id: 9, text: "새로운 기술을 배우는 방법은 무엇인가요?" },
      { id: 10, text: "이 직무에서 무엇을 기대하시나요?" },
    ];
    setQuestionList(questions);
  };

  // 채팅방 생성
  const handleCreateChat = async () => {
    try {
      const roomName = newChat.companyName;
      await api.post(`/api/v1/interview/interview-rooms?roomName=${roomName}`, {
        roomName: encodeURIComponent(roomName),
      });

      const { data } = await api.get("/api/v1/consulting/room");
      const content = data.data.content;
      setChats(content);
      setShowNewChat(false);
      setNewChat({ companyName: "" });
    } catch (error) {
      console.error("채팅방 생성 중 오류 발생:", error);
      alert("채팅방 생성 실패!");
    }
  };

  // 메시지 전송
  const handleSendMessage = async () => {
    if (userMessage.trim() && selectedChatId !== null) {
      const selectedChat = chats.find((chat) => chat.id === selectedChatId);

      if (selectedChat.finished) {
        setShowEndMessage(true);
        return;
      }

      try {
        const chatId = selectedChat.id;
        const updatedMessages = [
          ...(messagesByChat[chatId] || []),
          {
            text: userMessage,
            sender: "user",
            time: new Date().toLocaleTimeString(),
          },
        ];

        await api.post(`/api/v1/interview/interview-rooms/${chatId}/answers`, {
          questionId: questionList[updatedMessages.length - 1].id,
          answerContent: userMessage,
        });

        setMessagesByChat({
          ...messagesByChat,
          [chatId]: updatedMessages,
        });
        setUserMessage("");

        if (updatedMessages.length < maxQuestions) {
          const nextQuestion = {
            text: questionList[updatedMessages.length].text,
            sender: "ai",
          };
          const updatedWithQuestion = [...updatedMessages, nextQuestion];
          setMessagesByChat((prevMessages) => ({
            ...prevMessages,
            [chatId]: updatedWithQuestion,
          }));
        } else {
          const endMessage = {
            text: "면접이 종료되었습니다. 수고하셨습니다 : )",
            sender: "ai",
          };
          const updatedWithEndMessage = [...updatedMessages, endMessage];
          await api.put(
            `/api/v1/interview/interview-rooms/${chatId}/deactivate`
          );
          setMessagesByChat((prevMessages) => ({
            ...prevMessages,
            [chatId]: updatedWithEndMessage,
          }));
        }
      } catch (error) {
        console.error("메시지 전송 중 오류 발생:", error);
        alert("메시지 전송 실패!");
      }
    }
  };

  useEffect(() => {
    if (initialRoomId) setSelectedChatId(initialRoomId);
  }, [initialRoomId]);

  const handleChatClick = async (id) => {
    const selectedChat = chats.find((chat) => chat.id === id);
    if (!selectedChat) return;

    setSelectedChatId(id);
    setSelectedChatIndex(id);

    const chatId = selectedChat.id;

    // 서버에서 해당 채팅방의 기존 메시지 가져오기
    if (messagesByChat[chatId]) {
      try {
        console.log(chatId, messagesByChat[chatId], "ajdy");
        const response = await api.get(
          `/api/v1/interview/interview-rooms/${chatId}`
        );
        console.log(response.data, "dd");
        const existingMessages = response.data.data.messages.map((msg) => ({
          text: msg.content,
          sender: msg.sender === "user" ? "user" : "ai",
          time: new Date(msg.timestamp).toLocaleTimeString(),
        }));

        // 만약 기존 메시지가 없고 질문 목록이 있으면 첫 질문을 추가합니다.
        if (existingMessages.length === 0 && questionList.length > 0) {
          existingMessages.push({ text: questionList[0].text, sender: "ai" });
        }

        setMessagesByChat((prevMessages) => ({
          ...prevMessages,
          [chatId]: existingMessages,
        }));
      } catch (error) {
        console.error("채팅방 메시지 불러오기 중 오류 발생:", error);
      }
    } else if (messagesByChat[chatId].length === 0 && questionList.length > 0) {
      // 이미 `messagesByChat`에 채팅방이 등록되어 있지만 메시지가 없는 경우 첫 질문 추가
      setMessagesByChat((prevMessages) => ({
        ...prevMessages,
        [chatId]: [{ text: questionList[0].text, sender: "ai" }],
      }));
    }
  };

  useEffect(() => {
    if (selectedChatId && questionList.length > 0) {
      handleChatClick(selectedChatId);
    }
  }, [selectedChatId, questionList]);

  // 채팅방 삭제
  const handleDeleteChat = async () => {
    if (selectedChatIndex !== null) {
      try {
        await api.delete(
          `/api/v1/interview/interview-rooms/${selectedChatIndex}`
        );

        const updatedChats = chats.filter(
          (_, index) => index !== selectedChatIndex
        );
        setChats(updatedChats);

        const updatedMessagesByChat = { ...messagesByChat };
        delete updatedMessagesByChat[selectedChatIndex];
        setMessagesByChat(updatedMessagesByChat);

        setSelectedChatIndex(null);
        setShowExitConfirmation(false);
      } catch (error) {
        console.error("채팅방 삭제 중 오류 발생:", error);
      }
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSendMessage();
    }
  };

  const filteredChats = chats.filter(
    (chat) =>
      chat.roomName &&
      chat.roomName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-screen px-20 pt-20 pb-10">
      <div className="w-1/4 bg-[#FDFDFF] p-4 border border-[#E1E2FF] rounded-[20px]">
        <div className="flex items-center mb-4">
          <input
            type="text"
            placeholder="Company search"
            className="w-3/4 p-2 border rounded-md"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            className="ml-2 text-blue-500"
            onClick={() => setShowNewChat(true)}
          >
            CHAT +
          </button>
        </div>
        <div>
          {filteredChats.map((chat) => (
            <div
              key={chat.id}
              className={`p-4 bg-white rounded-md shadow mb-4 flex items-center cursor-pointer ${
                selectedChatId === chat.id ? "shadow-[0_0_10px_#B7B9FF]" : ""
              }`}
              onClick={() => handleChatClick(chat.id)}
            >
              <img
                src={MaleUser}
                alt="Company"
                className="w-12 h-12 rounded-full mr-4"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{chat.roomName}</h3>
              </div>
              <img src={Play} alt="Play" className="w-3 h-3 ml-4" />
            </div>
          ))}
        </div>
      </div>

      <div className="w-3/4 bg-[#FDFDFF] p-4 border border-[#E1E2FF] rounded-[20px] ml-4 flex flex-col">
        {selectedChatId !== null && (
          <div className="flex items-center justify-between bg-white p-4 rounded-md shadow mb-4">
            <div className="flex items-center">
              <img
                src={MaleUser}
                alt="Company"
                className="w-12 h-12 rounded-full mr-4"
              />
              <div>
                <h3 className="font-semibold">
                  {chats.find((chat) => chat.id === selectedChatId)?.roomName}
                </h3>
              </div>
            </div>
            <img
              src={Info}
              alt="Info"
              className="w-6 h-6 cursor-pointer"
              onClick={() => setShowExitConfirmation(true)}
            />
          </div>
        )}

        <div className="flex-1 overflow-y-auto">
          {messagesByChat[selectedChatId]?.map((message, index) => (
            <div key={index} className="mb-4">
              <div
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                } mb-1`}
              >
                {message.sender === "ai" && selectedChatId !== null && (
                  <img
                    src={MaleUser}
                    alt="AI"
                    className="w-8 h-8 rounded-full mr-2"
                  />
                )}
                <div
                  className={`p-3 rounded-lg ${
                    message.sender === "user"
                      ? "bg-[#384BF5] text-white"
                      : "bg-white border border-[#384BF5] text-[#384BF5]"
                  }`}
                >
                  {message.text}
                </div>
                {message.sender === "user" && (
                  <img
                    src={Profile_Man}
                    alt="User"
                    className="w-8 h-8 rounded-full ml-2"
                  />
                )}
              </div>
              <div
                className={`text-xs text-[#333333] mt-1 ${
                  message.sender === "user"
                    ? "text-right pr-10"
                    : "text-left pl-10"
                }`}
              >
                {message.time}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="flex items-center mt-4">
          <input
            type="text"
            placeholder="Type your message"
            className="flex-1 p-2 border rounded-md"
            value={userMessage}
            onChange={(e) => setUserMessage(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={handleSendMessage} className="ml-2">
            <img src={Up} alt="Up" className="w-4 h-5" />
          </button>
        </div>
      </div>

      {showNewChat && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg w-1/2 border border-[#384BF5]">
            <div className="flex flex-row items-center justify-between px-2">
              <div className="flex items-center">
                <img src={NewChat} alt="New Chat" className="w-8 h-8" />
                <h2 className="text-xl font-semibold p-2 pl-5">New Chat</h2>
              </div>
              <img
                src={X_Circle}
                alt="Close New Chat"
                className="w-7 h-7 cursor-pointer"
                onClick={() => setShowNewChat(false)}
              />
            </div>
            <hr className="border-[#384BF5] mb-4" />
            <div className="flex flex-col p-5">
              <label className="text-gray-600 font-semibold mb-1">
                기업명:
              </label>
              <input
                type="text"
                placeholder="회사명"
                className="w-full p-2 border rounded-md"
                value={newChat.companyName}
                onChange={(e) =>
                  setNewChat({ ...newChat, companyName: e.target.value })
                }
              />
            </div>
            <div className="flex justify-center space-x-4 my-6">
              <button
                className="px-6 py-2 border border-[#384BF5] text-[#384BF5] rounded-full hover:bg-[#D6DBFF]"
                onClick={() => setShowNewChat(false)}
              >
                삭제하기
              </button>
              <button
                className="px-6 py-2 bg-[#384BF5] text-white rounded-full hover:bg-[#2C3DBF]"
                onClick={handleCreateChat}
              >
                생성하기
              </button>
            </div>
          </div>
        </div>
      )}

      {showExitConfirmation && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg w-1/2 border border-[#384BF5]">
            <div className="flex flex-row items-center justify-between px-2">
              <div className="flex items-center">
                <img src={NewChat} alt="Delete Chat" className="w-8 h-8" />
                <h2 className="text-xl font-semibold p-2 pl-5">Delete Chat</h2>
              </div>
              <img
                src={X_Circle}
                alt="Close Delete Chat"
                className="w-7 h-7 cursor-pointer"
                onClick={() => setShowExitConfirmation(false)}
              />
            </div>
            <hr className="border-[#384BF5] mb-4" />
            <div className="p-4">
              <p className="text-center mb-6">채팅방을 나가시겠습니까?</p>
              <div className="flex justify-center space-x-4">
                <button
                  className="px-6 py-2 border border-[#384BF5] text-[#384BF5] rounded-full hover:bg-[#D6DBFF]"
                  onClick={() => setShowExitConfirmation(false)}
                >
                  아니오
                </button>
                <button
                  className="px-6 py-2 bg-[#384BF5] text-white rounded-full hover:bg-[#2C3DBF]"
                  onClick={handleDeleteChat}
                >
                  예
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEndMessage && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg w-1/3 border border-[#384BF5]">
            <div className="flex items-center px-5 py-3">
              <img
                src={HappyCloud}
                alt="Happy Cloud"
                className="w-8 h-8 mr-4"
              />
              <h2 className="text-xl font-semibold text-gray-700">채팅 종료</h2>
            </div>
            <hr className="border-[#384BF5] mb-4" />
            <div className="flex flex-col px-5 pt-5 pb-2">
              <p className="text-gray-600 font-semibold mb-8">
                이 면접은 종료되었습니다. 수고하셨습니다 : )
              </p>
              <button
                className="px-6 py-2 bg-[#384BF5] text-white rounded-full hover:bg-[#2C3DBF] mx-auto my-4"
                onClick={() => setShowEndMessage(false)}
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MockInterviewChat;
