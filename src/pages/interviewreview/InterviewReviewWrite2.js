import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function InterviewReviewWrite2({ addInterview, interviewInfo }) {
  // 수정: interviewInfo를 받아옴
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState(["Q1", "Q2", "Q3"]);
  const [tips, setTips] = useState("");
  const [interviewDate, setInterviewDate] = useState(null);
  const navigate = useNavigate();

  const addQuestion = () => {
    setQuestions([...questions, `Q${questions.length + 1}`]);
  };

  const handleSubmit = () => {
    if (title && tips && interviewDate) {
      const newInterview = {
        title,
        questions,
        tips,
        interviewDate: new Date(interviewDate),
        ...interviewInfo, // InterviewReviewWrite에서 받은 정보를 함께 저장
      };

      addInterview(newInterview); // 인터뷰 후기 저장
      navigate("/interviewreview");
    } else {
      alert("모든 필드를 입력하세요.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white pt-20 p-6">
      <h1 className="text-2xl font-bold mb-4 ml-4 text-left w-full max-w-4xl">
        면접 정보를 작성해주세요.
      </h1>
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
                <label className="mr-4 text-blue-700">{q}</label>
                <input
                  type="text"
                  placeholder={`질문을 입력해주세요.`}
                  className="text-sm appearance-none border border-[#B0B0B0] rounded flex-1 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
            ))}
            <div className="text-center">
              {" "}
              {/* 중앙 배치 */}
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
      </div>

      {/* 버튼 */}
      <div className="flex justify-center space-x-4 mt-6">
        <button
          onClick={handleSubmit} // 수정: '등록하기' 버튼 클릭 시 handleSubmit 호출
          className="bg-white text-[#0017E4] border border-[#0017E4] rounded-full py-2 px-6 hover:bg-[#0017E4] hover:text-white"
        >
          등록하기
        </button>
      </div>
    </div>
  );
}

export default InterviewReviewWrite2;
