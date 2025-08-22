import React, { useState } from "react";
import Play from "../assets/images/Play.png";
import Attach_File from "../assets/images/Attach_File.png";
import NewChat from "../assets/images/NewChat.png";
import X_Circle from "../assets/images/X_Circle.png";
import Up from "../assets/images/Up.png";
import Profile_Man from "../assets/images/Profile_Man.png";
import Info from "../assets/images/Info.png"; // Info 버튼 이미지 추가

// 초기 채팅 데이터 제거
const initialChats = []; // 초기 데이터를 빈 배열로 설정

const MockInterviewChat = () => {
  // 상태 관리
  const [chats, setChats] = useState(initialChats);
  const [newChat, setNewChat] = useState({
    companyName: "",
    interviewDate: "",
    importance: "",
    file: null,
    filePreview: null,
  });
  const [showNewChat, setShowNewChat] = useState(false);
  const [messagesByChat, setMessagesByChat] = useState({}); // 각 채팅방별 메시지 상태 관리
  const [userMessage, setUserMessage] = useState("");
  const [fileName, setFileName] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); // 검색어 상태 추가
  const [selectedChatIndex, setSelectedChatIndex] = useState(null); // 선택된 채팅 인덱스 관리
  const [showExitConfirmation, setShowExitConfirmation] = useState(false); // 채팅방 나가기 확인 창 상태

  // 새로운 채팅 생성 함수
  const handleCreateChat = () => {
    const newIndex = chats.length; // 새 채팅의 인덱스
    setChats([...chats, { ...newChat }]); // 새로운 채팅 추가
    setMessagesByChat({ ...messagesByChat, [newIndex]: [] }); // 새 채팅방의 메시지 초기화
    setShowNewChat(false);
    setNewChat({
      companyName: "",
      interviewDate: "",
      importance: "",
      file: null,
      filePreview: null,
    });
  };

  // 메시지 전송 함수
  const handleSendMessage = () => {
    if (userMessage.trim() && selectedChatIndex !== null) {
      // 선택된 채팅방의 메시지를 추가
      const updatedMessages = [
        ...(messagesByChat[selectedChatIndex] || []),
        {
          text: userMessage,
          sender: "user",
          time: new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }), // 시간 형식을 'am/pm'으로 변경하고 초 제거
        },
      ];
      setMessagesByChat({
        ...messagesByChat,
        [selectedChatIndex]: updatedMessages, // 해당 채팅방의 메시지 상태 업데이트
      });
      setUserMessage("");

      // AI의 응답을 모의로 추가 (실제 구현 시 API 호출로 대체)
      const aiResponse = "랜덤 질문이 나옵니다."; // 실제 응답으로 대체 필요
      setMessagesByChat({
        ...messagesByChat,
        [selectedChatIndex]: [
          ...updatedMessages,
          {
            text: aiResponse,
            sender: "ai",
            time: new Date().toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            }), // 시간 형식을 'am/pm'으로 변경하고 초 제거
          },
        ],
      });
    }
  };

  // 파일 변경 시 호출되는 함수
  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      setFileName(file.name);

      // 이미지 미리보기 생성
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewChat((prevChat) => ({
          ...prevChat,
          filePreview: reader.result, // filePreview 업데이트
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // 검색어에 맞게 필터링된 채팅 목록 반환
  const filteredChats = chats.filter((chat) =>
    chat.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 검색된 채팅을 클릭했을 때 원래 채팅방의 인덱스를 찾음
  const handleChatClick = (index) => {
    const originalChatIndex = chats.findIndex(
      (chat) => chat.companyName === filteredChats[index].companyName
    );
    setSelectedChatIndex(originalChatIndex); // 원래 인덱스를 설정
  };

  // 채팅방 나가기 확인 창 노출
  const handleExitChat = () => {
    setShowExitConfirmation(true);
  };

  // 채팅방 삭제 함수 (채팅 내용도 함께 삭제)
  const handleDeleteChat = () => {
    if (selectedChatIndex !== null) {
      const updatedChats = [...chats];
      updatedChats.splice(selectedChatIndex, 1); // 선택된 채팅방 삭제

      const updatedMessages = { ...messagesByChat };
      delete updatedMessages[selectedChatIndex]; // 선택된 채팅방의 메시지 삭제

      // 나머지 인덱스를 재정렬
      const newMessagesByChat = Object.keys(updatedMessages).reduce(
        (acc, key) => {
          const newKey = key > selectedChatIndex ? key - 1 : key; // 인덱스 재정렬
          acc[newKey] = updatedMessages[key];
          return acc;
        },
        {}
      );

      setChats(updatedChats);
      setMessagesByChat(newMessagesByChat);
      setSelectedChatIndex(null); // 선택된 채팅방 초기화
    }
    setShowExitConfirmation(false); // 확인 창 닫기
  };

  // 엔터 키 입력 처리 함수
  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSendMessage(); // 엔터를 누르면 메시지 전송
    }
  };

  return (
    <div className="flex h-screen px-20 pt-20 pb-10">
      {/* 좌측 컨텐츠 1: 채팅 목록 */}
      <div className="w-1/3 bg-[#FDFDFF] p-4 border border-[#E1E2FF] rounded-[20px]">
        <div className="flex items-center mb-4">
          <input
            type="text"
            placeholder="Company search"
            className="w-3/4 p-2 border rounded-md"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} // 검색어 업데이트
          />
          <button
            className="ml-2 text-blue-500"
            onClick={() => setShowNewChat(true)}
          >
            CHAT +
          </button>
        </div>
        <div>
          {filteredChats.map((chat, index) => (
            <div
              key={index}
              className={`p-4 bg-white rounded-md shadow mb-4 flex items-center cursor-pointer ${
                selectedChatIndex === index ? "shadow-[0_0_10px_#B7B9FF]" : ""
              }`}
              onClick={() => handleChatClick(index)} // 클릭 시 원래 채팅 인덱스 찾기
            >
              {/* filePreview를 사용하여 미리보기 이미지 표시 */}
              <img
                src={chat.filePreview || chat.icon}
                alt="Company"
                className="w-12 h-12 rounded-full mr-4"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{chat.companyName}</h3>
                <p className="text-sm text-gray-500">{chat.interviewDate}</p>
              </div>
              <div className="text-center">
                <p>{chat.importance}</p>
                <p className="text-sm text-gray-500">{chat.percentage}</p>
              </div>
              <img src={Play} alt="Play" className="w-3 h-3 ml-4" />
            </div>
          ))}
        </div>
      </div>

      {/* 우측 컨텐츠 1: 채팅 공간 */}
      <div className="w-2/3 bg-[#FDFDFF] p-4 border border-[#E1E2FF] rounded-[20px] ml-4 flex flex-col">
        {/* 상단 박스 - 이미지, 회사명, 면접 날짜, Info 버튼 */}
        {selectedChatIndex !== null && (
          <div className="flex items-center justify-between bg-white p-4 rounded-md shadow mb-4">
            <div className="flex items-center">
              <img
                src={
                  chats[selectedChatIndex].filePreview ||
                  chats[selectedChatIndex].icon
                }
                alt="Company"
                className="w-12 h-12 rounded-full mr-4"
              />
              <div>
                <h3 className="font-semibold">
                  {chats[selectedChatIndex].companyName}
                </h3>
                <p className="text-sm text-gray-500">
                  {chats[selectedChatIndex].interviewDate}
                </p>
              </div>
            </div>
            <img
              src={Info}
              alt="Info"
              className="w-6 h-6 cursor-pointer"
              onClick={handleExitChat} // Info 버튼 클릭 시 나가기 확인창 표시
            />
          </div>
        )}

        {/* 채팅 메시지 */}
        <div className="flex-1 overflow-y-auto">
          {(messagesByChat[selectedChatIndex] || []).map((message, index) => (
            <div key={index} className="mb-4">
              <div
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                } mb-1`}
              >
                {/* AI 이미지 표시 */}
                {message.sender === "ai" && selectedChatIndex !== null && (
                  <img
                    src={
                      chats[selectedChatIndex].filePreview ||
                      "/path/to/default_ai_image.png"
                    } // 선택된 채팅의 이미지 사용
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
                {/* 사용자 이미지 표시 */}
                {message.sender === "user" && (
                  <img
                    src={Profile_Man}
                    alt="User"
                    className="w-8 h-8 rounded-full ml-2"
                  />
                )}
              </div>
              {/* 시간 표시 - 메시지 박스에 따라 위치 */}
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
        </div>

        {/* 메시지 입력 */}
        <div className="flex items-center mt-4">
          <input
            type="text"
            placeholder="Type your message"
            className="flex-1 p-2 border rounded-md"
            value={userMessage}
            onChange={(e) => setUserMessage(e.target.value)}
            onKeyPress={handleKeyPress} // 엔터 키 이벤트 처리
          />
          <button onClick={handleSendMessage} className="ml-2">
            <img src={Up} alt="Up" className="w-4 h-5" />
          </button>
        </div>
      </div>

      {/* 새로운 채팅 생성 모달 */}
      {showNewChat && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg w-1/2 border border-[#384BF5]">
            <div className="flex flex-row items-center justify-between px-2">
              <div className="flex items-center">
                {/* NewChat 이미지와 제목 */}
                <img src={NewChat} alt="New Chat" className="w-8 h-8" />
                <h2 className="text-xl font-semibold p-2 pl-5">New Chat</h2>
              </div>
              {/* 우측에 배치된 X_Circle 이미지 */}
              <img
                src={X_Circle}
                alt="Close New Chat"
                className="w-7 h-7 cursor-pointer"
                onClick={() => setShowNewChat(false)}
              />
            </div>

            <hr className="border-[#384BF5] mb-4" />

            <div className="flex space-x-6 p-5">
              {/* 좌측 컨텐츠 2: 이미지 및 업로드 */}
              <div className="w-1/3 flex flex-col items-center justify-center">
                {newChat.filePreview ? (
                  <img
                    src={newChat.filePreview}
                    alt="Preview"
                    className="w-20 h-20 rounded-full mb-4"
                  />
                ) : (
                  <img
                    src="/path/to/image.png"
                    alt="Company"
                    className="w-20 h-20 rounded-full mb-4"
                  />
                )}

                {/* 파일 업로드 인풋과 텍스트 입력 */}
                <div className="flex items-center w-full">
                  <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />

                  {/* 파일 이름 입력란 */}
                  <input
                    type="text"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    placeholder="Please attach a file"
                    className="border-b-2 border-[#E1E2FF] w-full text-gray-300 focus:text-black focus:border-[#384BF5] outline-none py-1 text-xs"
                    style={{
                      maxWidth: "800px",
                      color: fileName ? "black" : "gray",
                    }}
                  />

                  {/* 파일 업로드 버튼 */}
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer flex items-center ml-2"
                  >
                    <img
                      src={Attach_File}
                      alt="Attach File"
                      className="w-6 h-6"
                    />
                  </label>
                </div>
              </div>

              {/* 우측 컨텐츠 2: 입력 필드 */}
              <div className="w-2/3">
                <div className="flex flex-col mb-4">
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
                <div className="flex flex-col mb-4">
                  <label className="text-gray-600 font-semibold mb-1">
                    면접일:
                  </label>
                  <input
                    type="text"
                    placeholder="면접 날짜"
                    className="w-full p-2 border rounded-md"
                    value={newChat.interviewDate}
                    onChange={(e) =>
                      setNewChat({ ...newChat, interviewDate: e.target.value })
                    }
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-gray-600 font-semibold mb-1">
                    중요도:
                  </label>
                  <input
                    type="text"
                    placeholder="중요도"
                    className="w-full p-2 border rounded-md"
                    value={newChat.importance}
                    onChange={(e) =>
                      setNewChat({ ...newChat, importance: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            {/* 하단 버튼 */}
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

      {/* 채팅방 나가기 확인 창 */}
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
                  onClick={() => setShowExitConfirmation(false)} // 나가기 취소
                >
                  아니오
                </button>
                <button
                  className="px-6 py-2 bg-[#384BF5] text-white rounded-full hover:bg-[#2C3DBF]"
                  onClick={handleDeleteChat} // 선택된 채팅 삭제
                >
                  예
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MockInterviewChat;
