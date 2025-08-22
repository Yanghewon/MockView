import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import { fetchAllReviews } from "../api/reviewService";
import { fetchCommunityPosts } from "../api/communityService"; // 커뮤니티 게시글을 가져오기 위한 import 추가
import api from "../api";

const MyPosts = () => {
  const [reviews, setReviews] = useState([]);
  const [communityPosts, setCommunityPosts] = useState([]); // 커뮤니티 게시글 상태 추가
  const [activeTab, setActiveTab] = useState("interview");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [profileData, setProfileData] = useState({
    fullName: "홍길동",
    email: "ikajx09@naver.com",
  });

  // 로그인 시 프로필 데이터를 localStorage에서 가져옴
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
    const loadReviews = async () => {
      try {
        const { data } = await api.get("/api/v1/reviews");
        // todo: author 없음
        const reviews = data.data.content;
        const userReviews = reviews.filter(
          (review) => review.userName === profileData.fullName
        );
        setReviews(userReviews || []);
      } catch (error) {
        console.error("Error fetching reviews:", error);
        setReviews([]);
      }
    };
    loadReviews();
  }, [profileData]);

  // 커뮤니티 게시글 로드
  useEffect(() => {
    const loadCommunityPosts = async () => {
      try {
        const { data } = await api.get("/api/v1/community", {});

        const filtered = data.data.content.filter(
          (c) => c.userResponseDto.username === profileData.fullName
        );
        setCommunityPosts(filtered || []);
      } catch (error) {
        console.error("Error fetching community posts:", error);
        setCommunityPosts([]);
      }
    };
    loadCommunityPosts();
  }, [profileData]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const currentReviews = reviews.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const currentCommunityPosts = communityPosts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="flex flex-row items-start justify-center min-h-screen pt-20 px-40 bg-white">
      {/* Sidebar Component */}
      <Sidebar profileData={profileData} handleLogout={() => {}} />

      {/* Spacer between Left and Right Content */}
      <div className="w-8"></div>

      {/* Main Content */}
      <div className="w-3/4 h-full">
        {/* Header Section */}
        <div className="p-5 py-8 border border-gray-400 rounded-lg mb-4">
          <h1 className="text-3xl font-bold">{`${
            profileData.fullName || "사용자"
          }님 의 커뮤니티 History`}</h1>
        </div>

        {/* Review List */}
        <div className="px-4 py-2 border border-gray-400 rounded-lg mb-8">
          {/* 탭 버튼 */}
          <div className="flex space-x-4 my-4 pb-3">
            <button
              className={`px-4 py-2 rounded border ${
                activeTab === "interview"
                  ? "bg-[#EEF0FF] text-black"
                  : "bg-white text-gray-500"
              } border-[#959595] hover:bg-[#EEF0FF]`}
              onClick={() => handleTabChange("interview")}
            >
              면접후기
            </button>
            <button
              className={`px-4 py-2 rounded border ${
                activeTab === "community"
                  ? "bg-[#EEF0FF] text-black"
                  : "bg-white text-gray-500"
              } border-[#959595] hover:bg-[#EEF0FF]`}
              onClick={() => handleTabChange("community")}
            >
              커뮤니티
            </button>
          </div>

          {activeTab === "interview" && (
            <div className="w-full max-w-4xl">
              {currentReviews.length > 0 ? (
                currentReviews.map((review) => (
                  <Link
                    to={`/reviews/${review.id}`}
                    key={review.id}
                    className="block mb-4"
                  >
                    <div className="p-4 border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition duration-150 ease-in-out">
                      <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold">{review.title}</h3>
                        <span className="text-gray-500 text-sm">
                          {review.date}
                        </span>
                      </div>
                      <p className="text-gray-600">{review.companyName}</p>
                      <div className="text-right">
                        <span className="text-blue-500 hover:underline">
                          더보기
                        </span>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="mt-8 border border-gray-300 rounded-lg h-80 flex items-center justify-center">
                  <p className="text-gray-500">면접 후기 내용 없음</p>
                </div>
              )}
            </div>
          )}

          {activeTab === "community" && (
            <div className="w-full max-w-4xl">
              {currentCommunityPosts.length > 0 ? (
                currentCommunityPosts.map((post) => (
                  <Link
                    to={`/community/${post.id}`}
                    key={post.id}
                    className="block mb-4"
                  >
                    <div className="p-4 border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition duration-150 ease-in-out">
                      <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold">{post.title}</h3>
                        <span className="text-gray-500 text-sm">
                          {post.date}
                        </span>
                      </div>
                      <p className="text-gray-600">
                        {post.content.slice(0, 100)}...
                      </p>
                      <div className="text-right">
                        <span className="text-blue-500 hover:underline">
                          더보기
                        </span>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="mt-8 border border-gray-300 rounded-lg h-80 flex items-center justify-center">
                  <p className="text-gray-500">커뮤니티 내용 없음</p>
                </div>
              )}
            </div>
          )}

          {/* Pagination */}
          <div className="flex justify-center items-center mt-8">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              className="px-3 py-1 text-gray-500"
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span className="px-2">{currentPage}</span>
            <button
              onClick={() =>
                setCurrentPage((prev) =>
                  activeTab === "interview"
                    ? currentPage * itemsPerPage < reviews.length
                      ? prev + 1
                      : prev
                    : currentPage * itemsPerPage < communityPosts.length
                    ? prev + 1
                    : prev
                )
              }
              className="px-3 py-1 text-gray-500"
              disabled={
                activeTab === "interview"
                  ? currentPage * itemsPerPage >= reviews.length
                  : currentPage * itemsPerPage >= communityPosts.length
              }
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyPosts;
