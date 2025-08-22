// src/pages/consulting/MyConsulting.js

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import api from "../api";

const MyConsulting = () => {
  const [chats, setChats] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [profileData, setProfileData] = useState({
    fullName: "홍길동",
    email: "ikajx09@naver.com",
  });
  const navigate = useNavigate();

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

  useEffect(() => {
    const loadUserChats = async () => {
      try {
        const { data } = await api.get("/api/v1/consulting/room");
        const content = data.data.content;
        setChats(content.filter((c) => c.status !== "INACTIVE"));
      } catch (error) {
        console.error("Error fetching chats:", error);
        setChats([]);
      }
    };
    loadUserChats();
  }, [profileData]);

  const filteredChats = chats.filter((chat) =>
    chat.roomName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastChat = currentPage * itemsPerPage;
  const indexOfFirstChat = indexOfLastChat - itemsPerPage;
  const currentChats = filteredChats.slice(indexOfFirstChat, indexOfLastChat);

  const totalPages = Math.ceil(filteredChats.length / itemsPerPage);

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handleConsultingClick = (chatId) => {
    navigate(`/consulting/${chatId}`);
  };

  return (
    <div className="flex flex-row items-start justify-center min-h-screen pt-20 px-40 bg-white">
      <Sidebar profileData={profileData} handleLogout={() => {}} />
      <div className="w-8"></div>
      <div className="w-3/4 h-full">
        <div className="p-5 py-8 border border-gray-400 rounded-lg mb-4">
          <h1 className="text-3xl font-bold">{`${
            profileData.fullName || "사용자"
          }님 의 Consulting History`}</h1>
        </div>
        <div className="px-4 py-2 border border-gray-400 rounded-lg mb-8">
          {/* 검색창 */}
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
                className="block mb-4 p-4 border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition duration-150 ease-in-out cursor-pointer"
                onClick={() => handleConsultingClick(chat.id)}
              >
                <h3 className="text-xl font-bold">{chat.roomName}</h3>
                <p className="text-blue-500 text-right hover:underline">
                  컨설팅 보러가기
                </p>
              </div>
            ))
          ) : (
            <div className="mt-8 border border-gray-300 rounded-lg h-80 flex items-center justify-center">
              <p className="text-gray-500">컨설팅 기록이 없습니다.</p>
            </div>
          )}

          {/* 페이지네이션 */}
          <div className="flex justify-center items-center mt-8">
            <button
              onClick={handlePrevious}
              className="px-3 py-1 text-gray-500"
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span className="px-2">{currentPage}</span>
            <button
              onClick={handleNext}
              className="px-3 py-1 text-gray-500"
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyConsulting;
