import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

const Consulting = () => {
  const [chats, setChats] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [chatsPerPage] = useState(10);
  const [profileData, setProfileData] = useState({ fullName: "" });
  const navigate = useNavigate();

  useEffect(() => {
    // 로컬 스토리지에서 사용자 정보 불러오기
    const storedProfileData = JSON.parse(localStorage.getItem("profileData"));
    if (storedProfileData) {
      setProfileData(storedProfileData);
    }
  }, []);

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const { data } = await api.get("/api/v1/consulting/room");
        const c = data.data.content;
        console.log(c);
        setChats(c.filter((c) => c.status !== "INACTIVE"));
      } catch (error) {
        console.error("Error fetching chats:", error);
      }
    };

    if (profileData.fullName) {
      fetchChats();
    }
  }, [profileData.fullName]);

  const filteredChats = chats.filter((chat) =>
    chat.roomName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastChat = currentPage * chatsPerPage;
  const indexOfFirstChat = indexOfLastChat - chatsPerPage;
  const currentChats = filteredChats.slice(indexOfFirstChat, indexOfLastChat);

  const totalPages = Math.ceil(filteredChats.length / chatsPerPage);

  const handleConsultingClick = (chatId) => {
    navigate(`/consulting/${chatId}`);
  };

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6 pt-24">
      <h1 className="text-3xl font-bold mb-6">기업 컨설팅 목록</h1>
      <div className="w-full max-w-4xl">
        <div className="flex justify-between items-center mb-4">
          <span>전체 {filteredChats.length} 건</span>
          <input
            type="text"
            placeholder="기업명 검색"
            className="border pl-4 p-2 rounded-full"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        {currentChats.length > 0 ? (
          currentChats.map((chat) => (
            <div
              key={chat.id}
              className="mb-6 p-4 border border-gray-300 rounded-lg shadow"
            >
              <h2
                className="text-xl font-bold mb-2 hover:underline cursor-pointer"
                onClick={() => handleConsultingClick(chat.id)}
              >
                {chat.roomName}
              </h2>
              <div className="text-gray-400 text-sm my-2 flex justify-between items-center">
                <span>
                  생성 날짜:{" "}
                  {new Date(chat.createdAt || Date.now()).toLocaleDateString()}
                </span>
                <button
                  className="text-blue-500 hover:underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleConsultingClick(chat.id);
                  }}
                >
                  결과 보러가기
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="mt-8 border border-gray-300 rounded-lg h-80 flex items-center justify-center">
            <p className="text-gray-500">컨설팅 내용 없음</p>
          </div>
        )}
      </div>

      {/* 페이지네이션 */}
      <div className="flex items-center space-x-2 mt-4">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className={`text-gray-500 ${
            currentPage === 1 ? "cursor-not-allowed" : "hover:underline"
          }`}
        >
          &larr; Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => paginate(index + 1)}
            className={`px-3 py-1 rounded ${
              currentPage === index + 1
                ? "bg-gray-800 text-white"
                : "bg-transparent text-gray-700"
            }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className={`text-gray-500 ${
            currentPage === totalPages
              ? "cursor-not-allowed"
              : "hover:underline"
          }`}
        >
          Next &rarr;
        </button>
      </div>

      <div className="flex justify-end w-full max-w-4xl mt-4">
        <Link
          to="/mockinterviewchat"
          className="border border-[#384BF5] text-[#384BF5] font-bold bg-white py-2 px-6 rounded-full hover:bg-[#F0F2FF]"
        >
          새 컨설팅 추가
        </Link>
      </div>
    </div>
  );
};

export default Consulting;
