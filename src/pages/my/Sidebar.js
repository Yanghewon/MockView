import React from "react";
import { NavLink } from "react-router-dom";
import Profile from "../../assets/images/Profile.png";
import MockInterview from "../../assets/images/MockInterview.png";
import RightLeft from "../../assets/images/RightLeft.png";
import WriteComment from "../../assets/images/WriteComment.png";
import Chat from "../../assets/images/Chat.png";
import Test from "../../assets/images/Test.png";

// 사용자 이미지 경로를 동적으로 설정하는 함수
const getProfileImage = (fileName) => {
  if (fileName) {
    return require(`../../assets/images/${fileName}`); // 파일 경로 설정
  }
  return Profile; // 기본 프로필 이미지
};

const Sidebar = ({ profileData, handleLogout }) => (
  <div className="w-1/4 flex flex-col h-full">
    <div className="flex flex-col items-center border border-[#959595] p-4 rounded-lg">
      <img
        src={getProfileImage(profileData.fileName)} // 동적으로 프로필 이미지 설정
        alt="Profile"
        className="rounded-full w-24 h-24"
      />
      <h2 className="mt-4">{profileData.fullName || "홍길동"}</h2>
      <p>{profileData.email || "ikajx09@naver.com"}</p>
      <div className="mt-4 flex flex-row items-center">
        <NavLink
          to="/my"
          className="border border-[#0017E4] text-[#0017E4] py-1 px-3 mr-3 rounded-md"
        >
          내 정보
        </NavLink>
        <button
          onClick={handleLogout}
          className="border border-[#0017E4] text-[#0017E4] py-1 px-3 rounded-md"
        >
          로그아웃
        </button>
      </div>
    </div>
    <nav className="mt-4 flex flex-col space-y-1 border border-[#959595] px-2 py-4 rounded-md">
      <NavLink
        to="/my"
        className={({ isActive }) =>
          `flex items-center px-2 py-3 rounded-md hover:bg-[#EEF0FF] ${
            isActive ? "bg-[#EEF0FF] text-black" : "text-gray-500 bg-white"
          }`
        }
      >
        <img src={Profile} alt="Profile" className="w-7 h-6 ml-5 mr-12" />
        프로필
      </NavLink>
      <NavLink
        to="/my-mockinterview"
        className={({ isActive }) =>
          `flex items-center px-2 py-3 rounded-md hover:bg-[#EEF0FF] ${
            isActive ? "bg-[#EEF0FF] text-black" : "text-gray-500 bg-white"
          }`
        }
      >
        <img
          src={MockInterview}
          alt="Mock Interview"
          className="w-7 h-7 ml-6 mr-11"
        />
        모의 면접 몰아보기
      </NavLink>
      <NavLink
        to="/my-consulting"
        className={({ isActive }) =>
          `flex items-center px-2 py-3 rounded-md hover:bg-[#EEF0FF] ${
            isActive ? "bg-[#EEF0FF] text-black" : "text-gray-500 bg-white"
          }`
        }
      >
        <img src={RightLeft} alt="Right Left" className="w-6 h-6 ml-6 mr-11" />
        면접 컨설팅
      </NavLink>
      <NavLink
        to="/my-post"
        className={({ isActive }) =>
          `flex items-center px-2 py-3 rounded-md hover:bg-[#EEF0FF] ${
            isActive ? "bg-[#EEF0FF] text-black" : "text-gray-500 bg-white"
          }`
        }
      >
        <img
          src={WriteComment}
          alt="Write Comment"
          className="w-7 h-7 ml-6 mr-11"
        />
        내가 쓴 글
      </NavLink>
      <NavLink
        to="/chat"
        className={({ isActive }) =>
          `flex items-center px-2 py-3 rounded-md hover:bg-[#EEF0FF] ${
            isActive ? "bg-[#EEF0FF] text-black" : "text-gray-500 bg-white"
          }`
        }
      >
        <img src={Chat} alt="1:1 Chat" className="w-11 h-8 ml-4 mr-10" />
        1:1 채팅
      </NavLink>
      <NavLink
        to="/test"
        className={({ isActive }) =>
          `flex items-center px-2 py-3 rounded-md hover:bg-[#EEF0FF] ${
            isActive ? "bg-[#EEF0FF] text-black" : "text-gray-500 bg-white"
          }`
        }
      >
        <img src={Test} alt="Test" className="w-7 h-7 ml-6 mr-11" />
        인적성검사
      </NavLink>
    </nav>
  </div>
);

export default Sidebar;
