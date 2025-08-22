import React, { useState, useEffect } from "react";
import Play from "../assets/images/Play.png";
import Attach_File from "../assets/images/Attach_File.png";
import NewChat from "../assets/images/NewChat.png";
import X_Circle from "../assets/images/X_Circle.png";
import Up from "../assets/images/Up.png";
import Profile_Man from "../assets/images/Profile_Man.png";
import Info from "../assets/images/Info.png";
import api from "./api";

const defaultChatInfo = {
  content: "",
  id: "",
};

const MockInterviewChat = () => {
  const [chats, setChats] = useState([]);
  const [newChat, setNewChat] = useState(defaultChatInfo);
  const [showNewChat, setShowNewChat] = useState(false);
  const [messagesByChat, setMessagesByChat] = useState([]);
  const [userMessage, setUserMessage] = useState("");
  const [fileName, setFileName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedChatIndex, setSelectedChatIndex] = useState(null);
  const [showExitConfirmation, setShowExitConfirmation] = useState(false);

  // 초기 채팅 데이터 로드
  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    // todo: 확인필요
    try {
      const { data } = await api.get(`/api/v1/interview/interview-rooms/${1}`);

      /**
       * 아래와 같이 데이터가 날라옴, 현재 퍼블리싱되어있는 구조랑 다름
       */

      const sample = {
        answers: ["하나", "둘", "셋"],
        id: 1,
        questions: [
          "최근 읽은 책이나 기사 중 인상 깊었던 내용을 공유해 주세요.",
          "최근 읽은 책이나 기사 중 인상 깊었던 내용을 공유해 주세요.",
          "최근 읽은 책이나 기사 중 인상 깊었던 내용을 공유해 주세요.",
        ],
        roomName: "roomName",
        status: "ACTIVE",
        message: "모의면접 채팅방을 성공적으로 반환하였습니다.",
        path: "http://localhost:8080/api/v1/interview/interview-rooms/1",
        state: 200,
        timestamp: "2024-11-09T07:43:16.805440",
      };

      // setChats(data);
      // const initialMessages = {};
      // data.forEach((chat, index) => {
      //   initialMessages[index] = chat.messages || [];
      // });
      // setMessagesByChat(initialMessages);
    } catch (error) {
      console.error("채팅 데이터를 가져오는 중 오류 발생:", error);
    }
  };

  // 새로운 채팅 생성 함수
  const handleCreateChat = async () => {
    try {
      const token = localStorage.getItem("token");
      // const response = await fetch(
      //   `http://localhost:8080/api/v1/interview/interview-rooms?roomName=${newChat.companyName}`,
      //   {
      //     method: "POST",
      //     headers: {
      //       "Content-Type": "application/json",
      //       Authorization: `Bearer ${token}`, // 토큰을 Authorization 헤더에 추가
      //     },
      //     body: JSON.stringify(newChat),
      //   }
      // );
      const response = { ok: true };
      if (response.ok) {
        // const createdChat = await response.json();

        //
        const { data: created } = await api.get(
          `/api/v1/interview/interview-rooms/${1}/questions`
        );

        //
        // todo: 생성된 룸 Id 가지고 목록 새로 불러야함
        // const { data: created } = await chatListResponse.json();

        setChats([...chats, created.data]);
        setMessagesByChat({ ...messagesByChat, [chats.length]: [] });
        setShowNewChat(false);
        setNewChat(defaultChatInfo);
      } else {
        alert("채팅방 생성 실패!");
      }
    } catch (error) {
      console.error("채팅방 생성 중 오류 발생:", error);
      alert("채팅방 생성 실패!");
    }
  };

  // 메시지 전송 함수
  const handleSendMessage = async () => {
    if (userMessage.trim() && selectedChatIndex !== null) {
      const newMessage = {
        text: userMessage,
        sender: "user",
        time: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
      };

      try {
        const questionId = chats[selectedChatIndex].id; // 선택된 채팅방 ID

        const { data } = await api.post(
          `/api/v1/interview/interview-rooms/${1}/answers`,
          {
            questionId: questionId,
            answerContent: userMessage,
          }
        );

        // const response = await fetch(`http://localhost:8080/chats/${chatId}`, {
        //   method: "PUT", // PUT 요청으로 수정
        //   headers: { "Content-Type": "application/json" },
        //   body: JSON.stringify({
        //     ...chats[selectedChatIndex],
        //     messages: [
        //       ...(messagesByChat[selectedChatIndex] || []),
        //       newMessage,
        //     ], // 기존 메시지 배열에 새로운 메시지 추가
        //   }),
        // });

        // setMessagesByChat({
        //   ...messagesByChat,
        //   [selectedChatIndex]: updatedMessages,
        // });
        // setUserMessage("");

        // if (response.ok) {
        //   const updatedMessages = [
        //     ...(messagesByChat[selectedChatIndex] || []),
        //     newMessage,
        //   ];
        //   setMessagesByChat({
        //     ...messagesByChat,
        //     [selectedChatIndex]: updatedMessages,
        //   });
        //   setUserMessage("");
        // } else {
        //   alert("메시지 전송 실패!");
        // }
      } catch (error) {
        console.error("메시지 전송 중 오류 발생:", error);
        alert("메시지 전송 실패!");
      }
    }
  };

  // 파일 변경 시 호출되는 함수
  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      setFileName(file.name);

      const reader = new FileReader();
      reader.onloadend = () => {
        setNewChat((prevChat) => ({
          ...prevChat,
          filePreview: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // 검색어에 맞게 필터링된 채팅 목록 반환
  const filteredChats = chats.filter((chat) =>
    chat.content.includes(searchTerm)
  );

  // 검색된 채팅을 클릭했을 때 원래 채팅방의 인덱스를 찾음
  const handleChatClick = (index) => {
    const originalChatIndex = chats.findIndex(
      (chat) => chat.companyName === filteredChats[index].companyName
    );
    setSelectedChatIndex(originalChatIndex);
  };

  // 채팅방 나가기 확인 창 노출
  const handleExitChat = () => {
    setShowExitConfirmation(true);
  };

  // 채팅방 삭제 함수
  const handleDeleteChat = () => {
    if (selectedChatIndex !== null) {
      const updatedChats = [...chats];
      updatedChats.splice(selectedChatIndex, 1);
      setChats(updatedChats);
      setMessagesByChat((prevMessages) => {
        const updatedMessages = { ...prevMessages };
        delete updatedMessages[selectedChatIndex];
        return updatedMessages;
      });
      setSelectedChatIndex(null);
    }
    setShowExitConfirmation(false);
  };

  // 엔터 키 입력 처리 함수
  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSendMessage();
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
          {filteredChats.map((chat, index) => (
            <div
              key={index}
              className={`p-4 bg-white rounded-md shadow mb-4 flex items-center cursor-pointer ${
                selectedChatIndex === index ? "shadow-[0_0_10px_#B7B9FF]" : ""
              }`}
              onClick={() => handleChatClick(index)}
            >
              {/* <img
                src={chat.filePreview || chat.icon}
                alt="Company"
                className="w-12 h-12 rounded-full mr-4"
              /> */}
              <div className="flex-1">
                <h3 className="font-semibold">{chat.content}</h3>
                {/* <p className="text-sm text-gray-500">{chat.interviewDate}</p> */}
              </div>
              {/* <img src={Play} alt="Play" className="w-3 h-3 ml-4" /> */}
            </div>
          ))}
        </div>
      </div>

      {/* 우측 컨텐츠 1: 채팅 공간 */}
      <div className="w-2/3 bg-[#FDFDFF] p-4 border border-[#E1E2FF] rounded-[20px] ml-4 flex flex-col">
        {selectedChatIndex !== null && (
          <div className="flex items-center justify-between bg-white p-4 rounded-md shadow mb-4">
            <div className="flex items-center">
              {/* <img
                src={
                  chats[selectedChatIndex].filePreview ||
                  chats[selectedChatIndex].icon
                }
                alt="Company"
                className="w-12 h-12 rounded-full mr-4"
              /> */}
              <div>
                <h3 className="font-semibold">
                  {chats[selectedChatIndex].content}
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

        <div className="flex-1 overflow-y-auto">
          123
          {messagesByChat[selectedChatIndex]?.map((message, index) => (
            <div key={index} className="mb-4">
              <div
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                } mb-1`}
              >
                {message.sender === "ai" && selectedChatIndex !== null && (
                  <img
                    src={
                      chats[selectedChatIndex].filePreview ||
                      "/path/to/default_ai_image.png"
                    }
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

            <div className="flex space-x-6 p-5">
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
                <div className="flex items-center w-full">
                  <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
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
