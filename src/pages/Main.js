import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AI from '../assets/images/AI.png';
import Meeting_Interface from '../assets/images/Meeting_Interface.png';
import Get_started_non from '../assets/images/Get_started_non.png';
import Icon_user from '../assets/images/Icon_user.png';
import Icon_star from '../assets/images/Icon_star.png';
import Icon_Company from '../assets/images/Icon_Company.png';
import Shadow from '../assets/images/Shadow.png';
import Left from '../assets/images/Left.png';
import Left_Click from '../assets/images/Left_Click.png';
import Right from '../assets/images/Right.png';
import Right_Click from '../assets/images/Right_Click.png';
import Profile_Man from '../assets/images/Profile_Man.png';
import Star from '../assets/images/Start.png';

const reviews = [
  { id: 1, title: '취뽀 성공기 1', location: '서울', rating: '4.5', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 1', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
  { id: 2, title: '취뽀 성공기 2', location: '부산', rating: '4.3', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 2', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
  { id: 3, title: '취뽀 성공기 3', location: '대전', rating: '4.3', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 3', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
  { id: 4, title: '취뽀 성공기 4', location: '대구', rating: '4.4', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 4', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
  { id: 5, title: '취뽀 성공기 5', location: '인천', rating: '4.2', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 5', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
  { id: 6, title: '취뽀 성공기 6', location: '광주', rating: '4.5', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 6', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
  { id: 7, title: '취뽀 성공기 7', location: '울산', rating: '4.3', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 7', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
  { id: 8, title: '취뽀 성공기 8', location: '경기', rating: '4.1', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 8', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
  { id: 9, title: '취뽀 성공기 9', location: '제주', rating: '4.2', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 9', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
  { id: 10, title: '취뽀 성공기 10', location: '강원', rating: '4.4', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 10', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
  { id: 11, title: '취뽀 성공기 11', location: '충청', rating: '4.5', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 11', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
  { id: 12, title: '취뽀 성공기 12', location: '전북', rating: '4.5', content: '[회사 이름] 지원 후기: AI 엔지니어 포지션 12', content2: '안녕하세요, 저는 최근에 AI 엔지니어 포지션에 지원하여 면접을 보고 온 후기를 공유하려 합니다. 이 후기가 저와 같은 직무를 준비하시는 분들께 공유를 하고자 이렇게 글을 작 ...' },
];

const Main = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLeftHovered, setIsLeftHovered] = useState(false);
  const [isRightHovered, setIsRightHovered] = useState(false);
  const navigate = useNavigate();

  // 한 번에 3개씩 보여주도록 슬라이스 (순환 구현)
  const itemsPerPage = 3;
  const totalPages = Math.ceil(reviews.length / itemsPerPage);
  const currentReviews = [
    ...reviews,
    ...reviews,
  ].slice(currentIndex, currentIndex + itemsPerPage);

  // 좌우 버튼 핸들러 (순환 구현)
  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + itemsPerPage) % reviews.length
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - itemsPerPage + reviews.length) % reviews.length
    );
  };

  // 페이지네이션 인덱스 계산
  const currentPage = Math.floor(currentIndex / itemsPerPage);

  return (
    <main>
      {/* 첫 번째 섹션 */}
      <section className="bg-white min-h-screen flex flex-col justify-center">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between mt-20 mt-10">
          {/* 왼쪽 텍스트 및 버튼 */}
          <div className="lg:w-1/2 space-y-6">
            <img src={AI} alt="AI logo" className="w-12 h-12" />
            <h1 className="text-5xl font-bold leading-snug">
              실전같은 모의면접, <br />
              이제 자신 있게 도전하세요!
            </h1>
            <p className="text-gray-600 text-xl">
              개별 맞춤형 모의면접으로 자신만의 차별점을 찾아내고, <br />
              면접 질문을 예측하여 완벽한 준비를 도와줍니다.
            </p>
            <div className="relative inline-block group pt-10 ">
              <img
                src={Get_started_non}
                alt="Get Started Non"
                className="cursor-pointer z-10 relative"
                onClick={() => navigate('/mockinterviewchat')} // 클릭 시 이동
              />
              <img
                src={Shadow}
                alt="Shadow"
                className="absolute z-0 left-0 right-0 top-10 inset-0 opacity-0 group-hover:opacity-100 transition-opacity transform scale-x-150"
              />
            </div>
          </div>

          {/* 오른쪽 이미지 */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end mt-10 lg:mt-0">
            <img src={Meeting_Interface} alt="Meeting Interface" />
          </div>
        </div>

        {/* 하단 아이콘 */}
        <div className="container mx-auto px-6 flex justify-center mt-12">
          <div className="flex flex-row items-center justify-center m-10 w-1/3">
            <img src={Icon_user} alt="User Icon" className="m-10 w-14 h-14" />
            <div className="text-left">
              <p className="font-extrabold text-2xl">90+</p>
              <p className="text-xl text-[#4F5665]">Successful</p>
            </div>
          </div>
          <div className="flex flex-row items-center justify-center m-10 w-1/3 border-l-2 border-[#EEEFF2]">
            <img src={Icon_star} alt="Star Icon" className="m-10 w-14 h-14" />
            <div className="text-left">
              <p className="font-extrabold text-2xl">4.8</p>
              <p className="text-xl text-[#4F5665]">Satisfaction</p>
            </div>
          </div>
          <div className="flex flex-row items-center justify-center m-10 w-1/3 border-l-2 border-[#EEEFF2]">
            <img src={Icon_Company} alt="Company Icon" className="m-10 w-14 h-14" />
            <div className="text-left">
              <p className="font-extrabold text-2xl">50+</p>
              <p className="text-xl text-[#4F5665]">Companies</p>
            </div>
          </div>
        </div>
      </section>


      {/* 두 번째 섹션 */}
      <section className="bg-white py-20 min-h-screen flex flex-col justify-center">
        <div className="container mx-auto">
          <h2 className="text-5xl font-extrabold text-center mb-8">“ 실제 면접 후기 ”</h2>
          <p className="text-center text-gray-600 mb-6">
            합격을 이끌어낸 진짜 면접 경험담과 준비 과정에서 얻은 실전 노하우
          </p>
          <a href="#!" className="block text-right text-blue-500 mb-6">더보기</a>

          {/* 후기 리스트 */}
          <div className="flex justify-center space-x-12 overflow-x-hidden">
            {currentReviews.map((review) => (
              <div key={review.id} className="border-2 border-[#384BF5] rounded-lg p-6 w-1/3">
                <div className="flex flex-row items-center mb-6">
                  <img src={Profile_Man} alt="Profile Man" className="mr-4 w-14 h-14" />
                  <div className="text-left">
                    <p className="font-bold text-lg">{review.title}</p>
                    <p className="text-sm text-[#4F5665]">{review.location}</p>
                  </div>
                  <div className="flex flex-row ml-auto items-center justify-center">
                    <p className="text-lg">{review.rating}</p>
                    <img src={Star} alt="Star" className="w-5 h-5 ml-1" />
                  </div>
                </div>
                <div>
                  <p className="mb-2">{review.content}</p>
                  <p className="mb-2">{review.content2}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 좌우 버튼 */}
          <div className="flex justify-between items-center mt-6 mx-20">
            <img
              src={isLeftHovered ? Left_Click : Left}
              alt="Left"
              className="cursor-pointer hover:opacity-80"
              onClick={handlePrev}
              onMouseEnter={() => setIsLeftHovered(true)}
              onMouseLeave={() => setIsLeftHovered(false)}
            />
            <img
              src={isRightHovered ? Right_Click : Right}
              alt="Right"
              className="cursor-pointer hover:opacity-80"
              onClick={handleNext}
              onMouseEnter={() => setIsRightHovered(true)}
              onMouseLeave={() => setIsRightHovered(false)}
            />
          </div>

          {/* 하단 페이지네이션 */}
          <div className="flex justify-center mt-6 space-x-2">
            {[...Array(totalPages)].map((_, index) => (
              <div
                key={index}
                className="w-3 h-3 rounded-full cursor-pointer"
                style={{
                  backgroundColor: index === currentPage ? '#384BF5' : '#D1D5DB', // bg-gray-300
                }}
              />
            ))}
          </div>

        </div>
      </section>
    </main>
  );
};

export default Main;