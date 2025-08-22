// src/pages/consulting/ConsultingDetail.js

import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ResultImage from "../../assets/images/Result.png";
import MaleUserImage from "../../assets/images/MaleUser.png";
import api from "../api";

const ConsultingDetail = () => {
  const { id } = useParams();
  const { chatId } = useParams(); // URL에서 chatId 가져오기
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPage, setTotalPage] = useState(1);
  const [content, setContent] = useState({});
  const [companyName, setCompanyName] = useState("");

  useEffect(() => {
    const fetchQuestionsAndAnswers = async () => {
      try {
        // const { data } = await api.get("/api/v1/consulting/room");
        // const c = data.data.content;

        // if (c.length) {
        const { data: d } = await api.get(
          `/api/v1/consulting/room/${id}?page=${currentPage}`
        );
        const content = d.data.content;
        const page = d.data.page;
        console.log(d.data, "data");
        setTotalPage(page.totalPages);
        setContent(content.at(0));
        setCompanyName(d.roomName || ""); // 회사명 설정
        // }
      } catch (error) {
        console.error("데이터를 가져오는 중 오류 발생:", error);
      }
    };
    fetchQuestionsAndAnswers();
  }, [chatId, currentPage]);

  // const currentFeedback = feedbackData[currentPage - 1] || {};

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < Math.min(10, totalPage)) setCurrentPage(currentPage + 1); // 최대 10페이지까지 제한
  };

  return (
    <div className="p-6 mt-16 max-w-6xl mx-auto">
      {/* 상단 섹션 */}
      <div className="bg-white shadow-md rounded-lg mb-6 border border-gray-200 rounded-2xl relative">
        <div className="flex items-center p-4">
          <img
            src={MaleUserImage}
            alt="User"
            className="h-10 w-10 rounded-full"
          />
          <div className="ml-4 flex items-center">
            <p className="font-bold">{companyName || "회사명"}</p>
          </div>
        </div>
        <hr className="border-gray-300" />

        <div>
          <div className="bg-white border rounded-lg p-4">
            {/* 질문 섹션 */}
            {content ? (
              <div className="flex items-start">
                <img
                  src={MaleUserImage}
                  alt="User"
                  className="h-10 w-10 rounded-full"
                />
                <div className="ml-4">
                  <p className="border border-[#384BF5] text-[#384BF5] p-4 rounded-lg">
                    {content.question || "질문 내용이 표시됩니다."}
                  </p>
                  {/* <p className="text-gray-500 mt-1 text-left">
                    {question.time || "질문 시간"}
                  </p> */}
                </div>
              </div>
            ) : (
              <p>질문이 없습니다.</p>
            )}

            {/* 답변 섹션 */}
            {content ? (
              <div className="flex items-start mt-4 justify-end">
                <div className="ml-4 bg-[#384BF5] text-white p-4 rounded-lg max-w-lg border border-[#384BF5]">
                  <p>{content.answer || "답변 내용이 표시됩니다."}</p>
                </div>
                <div className="bg-blue-500 text-white rounded-full h-10 w-10 flex items-center justify-center ml-4">
                  <i className="fas fa-user"></i>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 mt-1 text-right mb-4">
                답변이 없습니다.
              </p>
            )}
            {/* <p className="text-gray-500 mt-1 text-right mb-4">
              {answer ? answer.time : "답변 시간"}
            </p> */}

            {/* 페이지네이션 */}
            <div className="flex justify-end mt-2">
              <button
                className={`mr-4 text-gray-500 ${
                  currentPage === 1 ? "cursor-not-allowed" : "cursor-pointer"
                }`}
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
              >
                &larr;
              </button>
              <span className="text-lg font-semibold">
                {currentPage} / {Math.min(10, totalPage)}
              </span>
              <button
                className={`ml-4 text-gray-500 ${
                  currentPage === Math.min(10, totalPage)
                    ? "cursor-not-allowed"
                    : "cursor-pointer"
                }`}
                onClick={handleNextPage}
                disabled={currentPage === Math.min(10, totalPage)}
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 섹션 */}
      <div className="bg-white shadow-md rounded-lg border border-gray-300 rounded-2xl">
        <div className="flex items-center p-4">
          <img src={ResultImage} alt="Result" className="h-8 w-8 mr-4" />
          <h2 className="font-bold text-xl flex-1">Consulting content</h2>
        </div>
        <hr className="border-gray-300" />

        {/* 피드백 및 수정된 답변 표시 */}
        <div className="bg-white border rounded-lg p-6">
          <p className="text-[#384BF5]">
            {content?.feedback || "답변에 대한 피드백이 여기에 표시됩니다."}
          </p>
          {/* <p className="mt-4 text-[#384BF5]">
            <strong>수정할 부분:</strong>
            <br />
            {"currentFeedback.improvements" ||
              "수정할 부분에 대한 내용이 여기에 표시됩니다."}
          </p>
          <p className="mt-4 text-[#384BF5]">
            <strong>추가할 부분:</strong>
            <br />
            {"currentFeedback.additions" ||
              "추가할 부분에 대한 내용이 여기에 표시됩니다."}
          </p>
          <p className="mt-4 text-[#384BF5]">
            <strong>수정된 예시 답변:</strong>
            <br />
            {"currentFeedback.exampleAnswer" ||
              "수정된 예시 답변이 여기에 표시됩니다."}
          </p> */}
        </div>
      </div>
    </div>
  );
};

export default ConsultingDetail;
