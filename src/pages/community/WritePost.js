import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../api/communityService";
import api from "../api";

function WritePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState(""); // 상태를 추가하여 작성자를 저장
  const navigate = useNavigate();

  // 컴포넌트 마운트 시 로그인한 사용자 정보 가져오기
  useEffect(() => {
    const profileData = JSON.parse(localStorage.getItem("profileData")); // 로컬 스토리지에서 사용자 정보 가져오기
    if (profileData) {
      setAuthor(profileData.fullName); // 사용자의 fullName을 author에 저장
    }
  }, []);

  const handleSubmit = async () => {
    if (title && content) {
      await api.post("/api/v1/community", {
        title,
        content,
      });

      setTitle("");
      setContent("");
      navigate("/community");
    }
  };

  const handleDelete = () => {
    setTitle("");
    setContent("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white pt-20 p-6">
      <h1 className="text-2xl font-bold mb-4 ml-4 text-left w-full max-w-4xl">
        글을 작성해주세요.
      </h1>
      <div className="w-full text-center max-w-4xl p-8 bg-white border border-[#F3F3F3] rounded-[27px] shadow-[6px_6px_10px_rgba(0,0,0,0.1)]">
        <div className="mb-8 flex items-center justify-between">
          <label
            className="block text-gray-700 text-sm font-bold mb-2 w-1/4"
            htmlFor="title"
          >
            제목
          </label>
          <input
            id="title"
            type="text"
            placeholder="제목을 입력해주세요."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-sm appearance-none border border-[#B0B0B0] rounded w-5/6 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className="flex items-start justify-between">
          <label
            className="block text-gray-700 text-sm font-bold mb-2 w-1/4"
            htmlFor="content"
          >
            내용
          </label>
          <textarea
            id="content"
            placeholder="내용을 입력해주세요."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="text-sm appearance-none border border-[#B0B0B0] rounded w-5/6 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-80"
          />
        </div>
      </div>
      <div className="flex justify-center space-x-4 mt-6">
        <button
          onClick={handleDelete}
          className="bg-white text-[#0017E4] border border-[#0017E4] rounded-full py-2 px-6 hover:bg-[#0017E4] hover:text-white"
        >
          삭제하기
        </button>
        <button
          onClick={handleSubmit}
          className="bg-white text-[#0017E4] border border-[#0017E4] rounded-full py-2 px-6 hover:bg-[#0017E4] hover:text-white"
        >
          등록하기
        </button>
      </div>
    </div>
  );
}

export default WritePost;
