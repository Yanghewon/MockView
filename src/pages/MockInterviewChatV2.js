import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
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

const MAX_COUNT = 10;

const MockInterviewChatV2 = () => {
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
  const [loading, setLoading] = useState(false);
  const [chatData, setChatData] = useState();

  // const [questionList, setQuestionList] = useState([]);
  const messagesEndRef = useRef(null);

  // 채팅방 목록 가져오기
  const fetchChats = useCallback(async () => {
    try {
      const { data } = await api.get("/api/v1/consulting/room");
      const content = data.data.content;

      setChats(content.filter((c) => c.status !== "INACTIVE"));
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
  }, [fetchChats]);

  // 화면 맨 아래로 스크롤 유지
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messagesByChat, selectedChatId]);

  // 채팅방 생성
  const handleCreateChat = async () => {
    try {
      const roomName = newChat.companyName;
      await api.post(`/api/v1/interview/interview-rooms?roomName=${roomName}`, {
        roomName: encodeURIComponent(roomName),
      });

      const { data } = await api.get("/api/v1/consulting/room");
      const content = data.data.content;
      setChats(content.filter((c) => c.status !== "INACTIVE"));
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

      if (chatData?.answers.length >= MAX_COUNT) {
        setShowEndMessage(true);
        return;
      }

      try {
        if (loading) {
          return;
        }
        setLoading(true);
        const chatId = selectedChat.id;
        console.log(chatData, "gkgk");
        await api.post(`/api/v1/interview/interview-rooms/${chatId}/answers`, {
          questionId: chatData.questions.at(-1).id,
          answerContent: userMessage,
        });

        const r = await api.get(`/api/v1/interview/interview-rooms/${chatId}`);
        console.log(
          r.data.data.answers.length,
          r.data.data.questions.length,
          "갯수"
        );
        setChatData(r.data.data);

        if (r.data.data.answers.length >= MAX_COUNT) {
          await api.put(
            `/api/v1/interview/interview-rooms/${chatId}/deactivate`
          );
          setShowEndMessage(true);
          return;
        }

        // await api.get(`/api/v1/interview/interview-rooms/${chatId}/questions`);

        const r2 = await api.get(`/api/v1/interview/interview-rooms/${chatId}`);
        setChatData(r2.data.data);
        setUserMessage("");
      } catch (error) {
        console.error("메시지 전송 중 오류 발생:", error);
        alert("메시지 전송 실패!");
      } finally {
        setLoading(false);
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
    if (chatId) {
      try {
        console.log(chatId, messagesByChat[chatId], "ajdy");
        const response = await api.get(
          `/api/v1/interview/interview-rooms/${chatId}`
        );

        const realData = response.data.data;
        if (!realData.questions.length) {
          await api.get(
            `/api/v1/interview/interview-rooms/${chatId}/questions`
          );
        }

        const r = await api.get(`/api/v1/interview/interview-rooms/${chatId}`);
        setChatData(r.data.data);
      } catch (error) {
        console.error("채팅방 메시지 불러오기 중 오류 발생:", error);
      }
    }
  };

  useEffect(() => {
    if (selectedChatId) {
      handleChatClick(selectedChatId);
    }
  }, [selectedChatId]);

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
        setChatData(null);
        const { data } = await api.get("/api/v1/consulting/room");
        const content = data.data.content;

        setChats(content.filter((c) => c.status !== "INACTIVE"));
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

  const chatMessages = useMemo(() => {
    if (!chatData) {
      return [];
    }
    const q = chatData.questions.slice(0, MAX_COUNT).map((message, index) => ({
      message: message.content,
      id: message.id,
      type: "ai",
      time: chatData.questionsTimes?.[index] || null, // 시간 정보가 있다면 추가
    }));

    const a = chatData.answers.map((message, index) => ({
      message,
      type: "user",
      time: chatData.answersTimes?.[index] || null, // 시간 정보가 있다면 추가
    }));

    if (a.length >= MAX_COUNT) {
      q.push({
        message: "면접이 종료되었습니다. 수고하셨습니다 : )",
        type: "ai",
        id: -1,
      });
      setShowEndMessage(true);
    }

    const combined = [];
    const maxLength = Math.max(q.length, a.length);

    for (let i = 0; i < maxLength; i++) {
      if (q[i]) combined.push(q[i]);
      if (a[i]) combined.push(a[i]);
    }

    return combined;
  }, [chatData]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatData, selectedChatId]);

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

        <div className="flex-1 overflow-y-auto flex flex-col gap-4">
          <div>
            {chatMessages.map((message, index) => (
              <div key={index} className="mb-4">
                <div
                  className={`flex ${
                    message.type === "user" ? "justify-end" : "justify-start"
                  } mb-1`}
                >
                  {message.type === "ai" && (
                    <img
                      src={MaleUser}
                      alt="AI"
                      className="w-8 h-8 rounded-full mr-2"
                    />
                  )}
                  <div
                    className={`p-3 rounded-lg ${
                      message.type === "user"
                        ? "bg-[#384BF5] text-white"
                        : "bg-white border border-[#384BF5] text-[#384BF5]"
                    }`}
                  >
                    {message.message}
                  </div>
                  {message.type === "user" && (
                    <img
                      src={Profile_Man}
                      alt="User"
                      className="w-8 h-8 rounded-full ml-2"
                    />
                  )}
                </div>
                {/* <div
                className={`text-xs text-[#333333] mt-1 ${
                  message.sender === "user"
                    ? "text-right pr-10"
                    : "text-left pl-10"
                }`}
              >
                {message.time}
              </div> */}
              </div>
            ))}
          </div>

          <div ref={messagesEndRef} />
        </div>

        <div className="flex items-center mt-4">
          <input
            type="text"
            placeholder="Type your message"
            className="flex-1 p-2 border rounded-md"
            value={userMessage}
            disabled={chatData?.answers.length >= MAX_COUNT}
            onChange={(e) => setUserMessage(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button
            disabled={chatData?.answers.length >= MAX_COUNT}
            onClick={handleSendMessage}
            className="ml-2"
          >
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

export default MockInterviewChatV2;
