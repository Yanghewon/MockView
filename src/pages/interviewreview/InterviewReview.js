import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { fetchAllReviews, searchReviews } from "../api/reviewService";
import api from "../api";

function InterviewReview() {
  const [searchTerm, setSearchTerm] = useState("");
  const [interviews, setInterviews] = useState([]);

  const loadInterviews = useCallback(async () => {
    try {
      const { data } = await api.get("/api/v1/reviews");
      setInterviews(data.data.content || []);
    } catch (error) {
      console.error("Error fetching all reviews:", error);
      setInterviews([]);
    }
  }, []);

  const handleSearch = useCallback(async () => {
    try {
      if (searchTerm) {
        const { data } = await api.get("/api/v1/reviews/search", {
          params: {
            title: searchTerm,
          },
        });
        setInterviews(data.data.content || []);
      } else {
        await loadInterviews();
      }
    } catch (error) {
      console.error("Error searching reviews:", error);
      setInterviews([]);
    }
  }, [searchTerm, loadInterviews]);

  useEffect(() => {
    handleSearch();
  }, [handleSearch]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6 pt-24">
      <h1 className="text-3xl font-bold mb-6">면접 후기 게시글</h1>
      <div className="w-full max-w-4xl">
        <div className="flex justify-between items-center mb-4">
          <span>전체 {interviews.length} 건</span>
          <input
            type="text"
            placeholder="Search"
            className="border pl-4 p-2 rounded-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {interviews.length > 0 ? (
          interviews.map((interview) => (
            <div
              key={interview.id}
              className="mb-6 p-4 border border-gray-300 rounded-lg shadow"
            >
              <Link
                to={`/reviews/${interview.id}`}
                className="text-xl font-bold mb-2 hover:underline"
              >
                {interview.title}
              </Link>
              <div className="text-gray-400 text-sm my-2">
                <span>작성자: {interview.userName}</span>
              </div>
              <div className="text-gray-700 mb-2">
                {interview.questions &&
                  interview.questions.slice(0, 2).map((question, qIndex) => (
                    <p key={qIndex} className="mb-2">
                      <span className="text-[#0017E4] mr-2">{`Q${
                        qIndex + 1
                      }: `}</span>
                      {question}
                    </p>
                  ))}
                {interview.questions && interview.questions.length > 2 && (
                  <p className="text-gray-500 mb-2">...</p>
                )}
              </div>
              <div className="text-gray-500 text-sm mt-2">
                <span>{interview.date}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="mt-8 border border-gray-300 rounded-lg h-80 flex items-center justify-center">
            <p className="text-gray-500">면접 후기 내용 없음</p>
          </div>
        )}
      </div>
      <div className="flex justify-end w-full max-w-4xl mt-4">
        <Link
          to="/reviews/write"
          className="border border-[#384BF5] text-[#384BF5] font-bold bg-white py-2 px-6 rounded-full hover:bg-[#F0F2FF]"
        >
          글쓰기
        </Link>
      </div>
    </div>
  );
}

export default InterviewReview;
