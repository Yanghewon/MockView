import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Profile_Man_Big from "../../assets/images/Profile_Man_Big.png";
import api from "../api";

// 사용자 이미지 경로를 동적으로 설정하는 함수
const getProfileImage = (fileName) => {
  if (fileName) {
    return require(`../../assets/images/${fileName}`); // 파일 경로 설정
  }
  return Profile_Man_Big; // 기본 프로필 이미지
};

const My = () => {
  const [profileData, setProfileData] = useState({
    profileImage: "",
    fullName: "",
    email: "",
    password: "",
    phoneNumber: "",
  });
  const [editableProfileData, setEditableProfileData] = useState(profileData);
  const navigate = useNavigate();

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
      setEditableProfileData(user);
    };
    fn();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditableProfileData({
      ...editableProfileData,
      [name]: value,
    });
  };

  const handleSave = async () => {
    try {
      await api.put(`/api/v1/user/my-page`, {
        ...profileData,
        password: editableProfileData.password,
        updatePassword: editableProfileData.password,
      });

      const { data } = await api.get("/api/v1/user/my-page");

      if (false) {
        // setProfileData(editableProfileData);
        // localStorage.setItem(
        //   "profileData",
        //   JSON.stringify(editableProfileData)
        // );
        // alert("프로필이 저장되었습니다.");
      } else {
        // console.error("Failed to update profile:", response.statusText);
        alert("프로필 업데이트에 실패했습니다.");
      }
    } catch (error) {
      console.error("프로필 업데이트 요청 중 오류 발생:", error);
      alert("프로필 업데이트에 실패했습니다.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("profileData");
    navigate("/main");
  };

  const handleDeleteAccount = async () => {
    try {
      const response = await api.delete("/api/v1/user/my-page");

      if (response) {
        localStorage.removeItem("profileData");
        alert("회원 탈퇴가 완료되었습니다.");
        navigate("/");
      } else {
        console.error("Failed to delete account:", response.statusText);
        alert("회원 탈퇴에 실패했습니다.");
      }
    } catch (error) {
      console.error("회원 탈퇴 요청 중 오류 발생:", error);
      alert("회원 탈퇴에 실패했습니다.");
    }
  };

  return (
    <div className="flex flex-row items-start justify-center min-h-screen pt-20 px-40 bg-white">
      {/* Sidebar Component */}
      <Sidebar profileData={profileData} handleLogout={handleLogout} />

      {/* Spacer between Left and Right Content */}
      <div className="w-8"></div>

      {/* Main Content */}
      <div className="w-3/4 h-full">
        <div className="p-8 border border-[#959595] bg-white rounded-md">
          <div className="flex items-end mb-6">
            <img
              src={getProfileImage(profileData.fileName)} // 동적으로 프로필 이미지 설정
              alt="Profile Big"
              className="w-36 h-36 mr-6 rounded-full"
            />
            <div className="flex flex-col items-start justify-end">
              <p className="text-[#898989] text-2xl">안녕하세요!</p>
              <p className="text-3xl font-bold">{`${
                profileData.fullName || "홍길동"
              }님`}</p>
            </div>
          </div>

          <div className="bg-opacity-70 bg-white rounded-lg p-6 shadow-md h-full">
            {/* Profile Form */}
            <div className="flex mb-8">
              <label className="block font-bold text-gray-500 mb-4 w-1/4">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={editableProfileData.fullName}
                onChange={handleChange}
                className="w-3/4 p-2 border border-[#959595] rounded-md"
                placeholder="Enter your full name"
              />
            </div>
            <div className="flex mb-8">
              <label className="block font-bold text-gray-500 mb-2 w-1/4">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={editableProfileData.email}
                onChange={handleChange}
                className="w-3/4 p-2 border border-[#959595] rounded-md"
                placeholder="Enter your email"
              />
            </div>
            <div className="flex mb-8">
              <label className="block font-bold text-gray-500 mb-2 w-1/4">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={editableProfileData.password}
                onChange={handleChange}
                className="w-3/4 p-2 border border-[#959595] rounded-md"
                placeholder="Enter your password"
              />
            </div>
            <div className="flex mb-8">
              <label className="block font-bold text-gray-500 mb-2 w-1/4">
                Phone Number
              </label>
              <input
                type="text"
                name="phoneNumber"
                value={editableProfileData.phoneNumber}
                onChange={handleChange}
                className="w-3/4 p-2 border border-[#959595] rounded-md"
                placeholder="Enter your phone number"
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end space-x-2 mt-3">
          <button
            onClick={handleDeleteAccount}
            className="border border-[#0017E4] text-[#0017E4] py-2 px-4 rounded-md hover:bg-[#0017E4] hover:text-white"
          >
            회원탈퇴
          </button>
          <button
            onClick={handleSave}
            className="border border-[#0017E4] text-[#0017E4] py-2 px-4 rounded-md hover:bg-[#0017E4] hover:text-white"
          >
            변경하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default My;
