// src/pages/MyMockInterview.js

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import api from "../api";

const MyMockInterview = () => {
  const [mockInterviews, setMockInterviews] = useState([]);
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
    const loadMockInterviews = async () => {
      try {
        const { data } = await api.get("/api/v1/consulting/room");
        const content = data.data.content;

        setMockInterviews(content);
      } catch (error) {
        console.error("Error fetching mock interviews:", error);
        setMockInterviews([]);
      }
    };
    loadMockInterviews();
  }, [profileData]);

  const filteredMockInterviews = mockInterviews.filter((room) =>
    room.roomName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastInterview = currentPage * itemsPerPage;
  const indexOfFirstInterview = indexOfLastInterview - itemsPerPage;
  const currentMockInterviews = filteredMockInterviews.slice(
    indexOfFirstInterview,
    indexOfLastInterview
  );

  const totalPages = Math.ceil(filteredMockInterviews.length / itemsPerPage);

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handleRoomClick = (roomId) => {
    navigate(`/mockinterviewchat`, { state: { roomId } });
  };

  return (
    <div className="flex flex-row items-start justify-center min-h-screen pt-20 px-40 bg-white">
      <Sidebar profileData={profileData} handleLogout={() => {}} />
      <div className="w-8"></div>
      <div className="w-3/4 h-full">
        <div className="p-5 py-8 border border-gray-400 rounded-lg mb-4">
          <h1 className="text-3xl font-bold">{`${
            profileData.fullName || "사용자"
          }님 의 Mock Interview History`}</h1>
        </div>
        <div className="px-4 py-2 border border-gray-400 rounded-lg mb-8">
          {/* 검색창 */}
          <div className="flex justify-between items-center mb-4">
            <span>전체 {filteredMockInterviews.length} 건</span>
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

          {currentMockInterviews.length > 0 ? (
            currentMockInterviews.map((room) => (
              <div
                key={room.id}
                className="block mb-4 p-4 border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition duration-150 ease-in-out cursor-pointer"
                onClick={() => handleRoomClick(room.id)}
              >
                <h3 className="text-xl font-bold">{room.roomName}</h3>
                <p className="text-blue-500 text-right hover:underline">
                  모의 면접 보러가기
                </p>
              </div>
            ))
          ) : (
            <div className="mt-8 border border-gray-300 rounded-lg h-80 flex items-center justify-center">
              <p className="text-gray-500">Mock Interview 기록이 없습니다.</p>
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

export default MyMockInterview;
