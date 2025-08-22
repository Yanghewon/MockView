import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchReviewById } from "../api/reviewService";
import PerfectIcon from "../../assets/images/Perfect.png";
import PositiveIcon from "../../assets/images/Positive.png";
import NegativeIcon from "../../assets/images/Negative.png";
import ResultIcon from "../../assets/images/Result.png";
import api from "../api";

function InterviewReviewDetail() {
  const { id } = useParams(); // URL에서 id 파라미터 가져옴
  const [interview, setInterview] = useState(null);
  useEffect(() => {
    const loadReviewDetail = async () => {
      try {
        const { data } = await api.get(`/api/v1/reviews/${id}`);
        console.log(data.data, "하하");
        setInterview(data.data);
      } catch (error) {
        console.error("Error fetching interview details:", error);
      }
    };
    loadReviewDetail();
  }, [id]);

  const getRatingIcon = (rating) => {
    if (rating === "POSITIVE") return PerfectIcon;
    if (rating === "NEUTRAL") return PositiveIcon;
    if (rating === "NEGATIVE") return NegativeIcon;
    return null;
  };

  if (!interview) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-white p-6 pt-24">
      <div className="max-w-5xl mx-auto">
        <Link to="/reviews" className="text-blue-500 mb-6 block">
          ← 전체 게시글
        </Link>
        <div className="border p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-6">
            <h1 className="text-3xl font-bold mr-4">{interview.companyName}</h1>
            <span
              className={`px-2 py-1 text-sm bg-white border rounded-md ${
                interview.result === "FAIL"
                  ? "text-[#F53838] border-[#F53838]"
                  : "text-[#384BF5] border-[#384BF5]"
              }`}
            >
              {interview.result}
            </span>
            <span className="text-gray-500 ml-auto">
              {new Date().toLocaleDateString()}
            </span>
          </div>

          {/* 직종, 경력, 작성 날짜 */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-700">
              {/* todo: jobType 여전히 누락 */}
              {interview.jobType} | {interview.workExpertise} |{" "}
              {interview.interviewDate}
            </p>
          </div>

          {/* 전반적인 평가 및 결과 */}
          <div className="flex items-start mb-6 pt-7 pb-10">
            <div className="flex items-center">
              <img
                src={getRatingIcon(interview.evaluation)}
                alt="평가 아이콘"
                className="w-13 h-13 mr-2"
              />
              <div>
                <p className="text-gray-500">전반적인 평가</p>
                <p className="text-black">{interview.interviewRating}</p>
              </div>
            </div>
            <div className="flex items-center ml-6">
              <img
                src={ResultIcon}
                alt="결과 아이콘"
                className="w-13 h-13 mr-2"
              />
              <div>
                <p className="text-gray-500">결과</p>
                <p
                  className={`text-black ${
                    interview.result === "FAIL"
                      ? "text-[#F53838]"
                      : "text-[#384BF5]"
                  }`}
                >
                  {interview.result}
                </p>
              </div>
            </div>
          </div>

          {/* 진행 방식 */}
          <div className="flex mb-12">
            <p className="font-bold w-1/4">진행 방식</p>
            <p className="text-gray-700 w-3/4">{interview.process}</p>
          </div>

          {/* 면접 질문 */}
          <div className="flex mb-7">
            <p className="font-bold w-1/4">면접 질문</p>
            <div className="text-gray-700 w-3/4">
              {interview.interviewQuestions &&
                interview.interviewQuestions.map((question, index) => (
                  <div key={index} className="flex mb-2">
                    <span className="text-[#0017E4] font-bold mr-2 mb-5">{`Q${
                      index + 1
                    }: `}</span>
                    <span>{question || "질문이 없습니다."}</span>
                  </div>
                ))}
            </div>
          </div>

          {/* 면접 Tip 및 특이사항 */}
          <div className="flex mb-6">
            <p className="font-bold w-1/4">면접 Tip 및 특이사항</p>
            <p className="text-gray-700 w-3/4">{interview.tips}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterviewReviewDetail;
