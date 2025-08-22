import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { createReview, fetchAllReviews } from "../api/reviewService";
import api from "../api";

function InterviewReviewWrite() {
  const [companyName, setCompanyName] = useState("");
  const [jobType, setJobType] = useState("");
  const [interviewRating, setInterviewRating] = useState("");
  const [interviewResult, setInterviewResult] = useState("");
  const [experience, setExperience] = useState("");
  const [progressMethod, setProgressMethod] = useState("");
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState(["", "", ""]);
  const [tips, setTips] = useState("");
  const [interviewDate, setInterviewDate] = useState(null);
  const [step, setStep] = useState(1);
  const [error, setError] = useState(null);
  const [nextId, setNextId] = useState("1"); // 초기값 문자열로 설정
  const [author, setAuthor] = useState(""); // fullName을 저장할 state
  const navigate = useNavigate();

  // 로그인한 사용자의 fullName 가져오기
  useEffect(() => {
    const profileData = JSON.parse(localStorage.getItem("profileData"));
    if (profileData) {
      setAuthor(profileData.fullName);
    }
  }, []);

  // 리뷰 목록 중 가장 큰 id 찾기
  useEffect(() => {
    const loadReviews = async () => {
      try {
        const { data } = await api.get("/api/v1/reviews");
        const reviews = data.data.content;
        if (reviews && reviews.length > 0) {
          const maxId = reviews.reduce(
            (max, review) => Math.max(max, Number(review.id || "0")),
            0
          );
          setNextId(String(maxId + 1));
        } else {
          setNextId("1"); // 데이터가 없을 때 nextId를 "1"로 유지
        }
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      }
    };
    loadReviews();
  }, []);

  const handleNext = () => {
    setStep(2);
  };

  const addQuestion = () => {
    setQuestions([...questions, ""]);
  };

  const handleQuestionChange = (index, value) => {
    const newQuestions = [...questions];
    newQuestions[index] = value;
    setQuestions(newQuestions);
  };

  const handleSubmit = async () => {
    if (
      title &&
      tips &&
      interviewDate &&
      questions.some((q) => q.trim() !== "")
    ) {
      const newInterview = {
        id: nextId, // 문자열로 저장
        author, // 로그인한 사용자의 fullName을 author로 저장
        companyName,
        expertise: jobType,
        evaluation: interviewRating,
        result: interviewResult,
        workExpertise: experience,
        process: progressMethod,
        title,
        interviewQuestions: questions,
        tips,
        interviewDate: new Date(interviewDate).toLocaleDateString(),
        date: new Date().toLocaleDateString(),
      };

      console.log(newInterview, "dd");

      try {
        await api.post("/api/v1/reviews", newInterview);
        navigate("/reviews");
      } catch (error) {
        console.error("Failed to submit review:", error);
        setError("리뷰 제출에 실패했습니다. 서버 상태를 확인하세요.");
      }
    } else {
      alert("모든 필드를 입력하세요.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white pt-20 p-6">
      <h1 className="text-2xl font-bold mb-4 ml-4 text-left w-full max-w-4xl">
        {step === 1
          ? "면접 정보를 작성해주세요."
          : "추가 면접 정보를 작성해주세요."}
      </h1>

      {error && (
        <div className="bg-red-100 text-red-600 p-4 rounded-lg mb-4">
          {error}
        </div>
      )}

      {step === 1 ? (
        <div className="w-full text-center max-w-4xl p-8 bg-white border border-[#F3F3F3] rounded-[27px] shadow-[6px_6px_10px_rgba(0,0,0,0.1)]">
          {/* 기업명 입력 필드 */}
          <div className="mb-8 flex items-center justify-between">
            <label
              className="block text-gray-700 text-sm font-bold mb-2 w-1/4"
              htmlFor="companyName"
            >
              기업명
            </label>
            <input
              id="companyName"
              type="text"
              placeholder="기업명을 입력해주세요."
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="text-sm appearance-none border border-[#B0B0B0] rounded w-5/6 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
          {/* 직종 선택박스 */}
          <div className="mb-8 flex items-center justify-between">
            <label
              className="block text-gray-700 text-sm font-bold mb-2 w-1/4"
              htmlFor="jobType"
            >
              직종
            </label>
            <select
              id="jobType"
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="text-sm appearance-none border border-[#B0B0B0] rounded w-5/6 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            >
              <option value="">직종을 선택해주세요</option>
              <option value="DATA_SCIENCE">데이터 과학</option>
              <option value="FINANCE">금융</option>
              <option value="MARKETING">마케팅</option>
              <option value="CONSULTING">컨설팅</option>
              <option value="HUMAN_RESOURCES">인적 자원</option>
              <option value="PROJECT_MANAGEMENT">프로젝트 관리</option>

              {/* SOFTWARE_ENGINEERING,   // 소프트웨어 엔지니어링
    DATA_SCIENCE,           // 데이터 과학
    FINANCE,                // 금융
    MARKETING,              // 마케팅
    CONSULTING,             // 컨설팅
    HUMAN_RESOURCES,        // 인적 자원
    PROJECT_MANAGEMENT,     // 프로젝트 관리
    SALES,                  // 영업
    PUBLIC_SERVICE,         // 공무원
    HEALTHCARE,             // 헬스케어
    EDUCATION,              // 교육
    ENTREPRENEURSHIP,       // 창업 및 스타트업
    OTHER                   // 기타 */}
            </select>
          </div>
          {/* 면접 평가 선택박스 */}
          <div className="mb-8 flex items-center justify-between">
            <label
              className="block text-gray-700 text-sm font-bold mb-2 w-1/4"
              htmlFor="interviewRating"
            >
              면접 평가
            </label>
            <select
              id="interviewRating"
              value={interviewRating}
              onChange={(e) => setInterviewRating(e.target.value)}
              className="text-sm appearance-none border border-[#B0B0B0] rounded w-5/6 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            >
              <option value="">면접 평가를 선택해주세요</option>
              <option value="POSITIVE">긍정</option>
              <option value="NEUTRAL">평이</option>
              <option value="NEGATIVE">부정</option>
            </select>
          </div>
          {/* 면접 결과 선택박스 */}
          <div className="mb-8 flex items-center justify-between">
            <label
              className="block text-gray-700 text-sm font-bold mb-2 w-1/4"
              htmlFor="interviewResult"
            >
              면접 결과
            </label>
            <select
              id="interviewResult"
              value={interviewResult}
              onChange={(e) => setInterviewResult(e.target.value)}
              className="text-sm appearance-none border border-[#B0B0B0] rounded w-5/6 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            >
              <option value="">면접 결과를 선택해주세요</option>
              <option value="PASS">합격</option>
              {/* <option value="결과 대기">결과 대기</option> */}
              <option value="FAIL">불합격</option>
            </select>
          </div>
          {/* 경력 선택박스 */}
          <div className="mb-8 flex items-center justify-between">
            <label
              className="block text-gray-700 text-sm font-bold mb-2 w-1/4"
              htmlFor="experience"
            >
              경력
            </label>
            <select
              id="experience"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="text-sm appearance-none border border-[#B0B0B0] rounded w-5/6 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            >
              <option value="">경력을 선택해주세요</option>
              <option value="ENTRY_LEVEL">신입</option>
              <option value="JUNIOR">1-3년차</option>
              <option value="MID_LEVEL">4-6년차</option>
              <option value="SENIOR">7-9년차</option>
              {/* ENTRY_LEVEL("신입"),
    JUNIOR("1-3년차"),
    MID_LEVEL("4-6년차"),
    SENIOR("7-9년차"),
    EXPERT("10년차 이상"); */}
            </select>
          </div>
          {/* 진행 방식 입력 필드 */}
          <div className="mb-8 flex items-center justify-between">
            <label
              className="block text-gray-700 text-sm font-bold mb-2 w-1/4"
              htmlFor="progressMethod"
            >
              진행 방식
            </label>
            <input
              id="progressMethod"
              type="text"
              placeholder="진행 방식을 입력해주세요."
              value={progressMethod}
              onChange={(e) => setProgressMethod(e.target.value)}
              className="text-sm appearance-none border border-[#B0B0B0] rounded w-5/6 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
          {/* 버튼 */}
          <div className="flex justify-center space-x-4 mt-6">
            <button
              onClick={handleNext}
              className="bg-white text-[#0017E4] border border-[#0017E4] rounded-full py-2 px-6 hover:bg-[#0017E4] hover:text-white"
            >
              다음
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full text-left max-w-4xl p-8 bg-white border border-[#F3F3F3] rounded-[27px] shadow-[6px_6px_10px_rgba(0,0,0,0.1)]">
          {/* 제목 입력 필드 */}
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

          {/* 면접 질문 */}
          <div className="mb-8 flex items-start justify-between space-x-5">
            <label className="block text-gray-700 text-sm font-bold mb-2 w-1/6">
              면접 질문
            </label>
            <div className="w-5/6">
              {questions.map((q, index) => (
                <div key={index} className="flex items-center mb-4">
                  <label className="mr-4 text-blue-700">{`Q${
                    index + 1
                  }`}</label>
                  <input
                    type="text"
                    placeholder={`질문을 입력해주세요.`}
                    value={q}
                    onChange={(e) =>
                      handleQuestionChange(index, e.target.value)
                    }
                    className="text-sm appearance-none border border-[#B0B0B0] rounded flex-1 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  />
                </div>
              ))}
              <div className="text-center">
                <button
                  onClick={addQuestion}
                  className="text-blue-500 hover:text-blue-700"
                >
                  + 질문 추가
                </button>
              </div>
            </div>
          </div>

          {/* 면접 Tip 및 특이사항 */}
          <div className="mb-8 flex items-start justify-between">
            <label
              className="block text-gray-700 text-sm font-bold mb-2 w-1/4"
              htmlFor="tips"
            >
              면접 Tip 및 특이사항
            </label>
            <textarea
              id="tips"
              placeholder="특이사항을 입력해주세요."
              value={tips}
              onChange={(e) => setTips(e.target.value)}
              className="text-sm appearance-none border border-[#B0B0B0] rounded w-5/6 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-40"
            />
          </div>

          {/* 면접 날짜 선택 */}
          <div className="mb-8 flex items-center justify-start space-x-6">
            <label className="block text-gray-700 text-sm font-bold mb-2 w-1/5">
              면접 날짜
            </label>
            <DatePicker
              selected={interviewDate}
              onChange={(date) => setInterviewDate(date)}
              dateFormat="yyyy/MM/dd"
              placeholderText="면접 날짜를 선택하세요."
              className="text-sm border border-[#B0B0B0] rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>

          {/* 등록하기 버튼 */}
          <div className="flex justify-center space-x-4 mt-6">
            <button
              onClick={handleSubmit}
              className="bg-white text-[#0017E4] border border-[#0017E4] rounded-full py-2 px-6 hover:bg-[#0017E4] hover:text-white"
            >
              등록하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default InterviewReviewWrite;
