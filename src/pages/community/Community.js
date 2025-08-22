import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { fetchPosts } from "../api/communityService";
import api from "../api";

function Community() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const loadPosts = useCallback(async () => {
    try {
      const { data } = await api.get("/api/v1/community");

      console.log(data.data.content, "ct");
      setPosts(data.data.content || []);
    } catch (error) {
      console.error("Error fetching posts:", error);
      setPosts([]);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6 pt-24">
      <h1 className="text-3xl font-bold mb-6">커뮤니티 게시글</h1>
      <div className="w-full max-w-4xl">
        <div className="flex justify-between items-center mb-4">
          <span>전체 {posts.length} 건</span>
          <input
            type="text"
            placeholder="Search"
            className="border pl-4 p-2 rounded-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {posts.length > 0 ? (
          posts.map((post) => (
            <div
              key={post.id}
              className="mb-6 p-4 border border-gray-300 rounded-lg shadow"
            >
              <Link
                to={`/postdetail/${post.id}`}
                className="text-xl font-bold mb-2 hover:underline"
              >
                {post.title}
              </Link>
              <div className="text-gray-400 text-sm my-2">
                <span>작성자: {post.userResponseDto.username}</span>{" "}
                {/* 작성자 이름을 API에서 가져온 것 */}
              </div>
              <p className="text-gray-700">{post.content.slice(0, 100)}...</p>
              <div className="text-gray-500 text-sm mt-2">
                <span>{post.date}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="mt-8 border border-gray-300 rounded-lg h-80 flex items-center justify-center">
            <p className="text-gray-500">커뮤니티 내용 없음</p>
          </div>
        )}
      </div>
      <div className="flex justify-end w-full max-w-4xl mt-4">
        <Link
          to="/writepost"
          className="border border-[#384BF5] text-[#384BF5] font-bold bg-white py-2 px-6 rounded-full hover:bg-[#F0F2FF]"
        >
          글쓰기
        </Link>
      </div>
    </div>
  );
}

export default Community;
