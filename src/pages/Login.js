import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Login_Image from "../assets/images/Login_Image.png";
import Logo from "../assets/images/Logo.png";
import { jwtDecode } from "jwt-decode";
import api from "./api";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 로그인 버튼 클릭 시 로컬 스토리지에 저장된 회원 정보와 비교 함수
  const handleLogin = async () => {
    try {
      // fix 공통 fecth -> axios로 대체
      const { data } = await api.post("/api/v1/sign/login", {
        email,
        password,
      });

      if (data.success) {
        alert("로그인 성공!");
        localStorage.setItem("token", data.token);
        // fix: token decoding해서 회원정보 저장
        const decodedToken = jwtDecode(data.token);
        // 로그인 성공 시 로컬 스토리지에 회원 정보 저장
        localStorage.setItem("profileData", JSON.stringify(decodedToken));

        navigate("/main");
      } else {
        alert("이메일 또는 비밀번호가 일치하지 않습니다.");
      }
    } catch (error) {
      console.error("로그인 요청 중 오류 발생:", error);
      alert("로그인 실패!");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div
        className="bg-white rounded-lg shadow-custom flexmd:flex-row w-full max-w-4xl p-6 m-6"
        style={{ boxShadow: "6px 6px 10px 4px rgba(33, 52, 101, 0.31)" }}
      >
        <div className="relative flex w-full flex-col md:flex-row lg:flex-row">
          <div className="flex justify-center items-center py-3">
            <img
              src={Login_Image}
              alt="Login"
              className="w-full h-auto sm:w-full md:w-full"
            />
            <img
              src={Logo}
              alt="Logo"
              className="absolute left-50"
              style={{ top: "4.82rem", width: "25%" }}
            />
          </div>
          <div className="p-6 flex flex-col justify-center">
            <h2 className="text-4xl font-bold mb-4">Login</h2>
            <div className="text-sm text-gray-400 mb-6">
              Welcome to MockView! Start your AI-powered mock interview with a
              simple login.
            </div>
            <div className="mb-4">
              <label className="block text-gray-500 font-bold mb-2">
                User Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Please enter your email"
                className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-2 text-sm placeholder-gray-300"
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-500 font-bold mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Please enter your password"
                className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-2 text-sm placeholder-gray-300"
              />
            </div>
            <div className="flex justify-center mt-8">
              <button
                onClick={handleLogin} // 로그인 처리
                className="bg-[#0047FF] text-white font-bold py-2 px-12 rounded-lg shadow-lg transition duration-300 ease-in-out transform hover:scale-105 hover:bg-blue-600"
              >
                Get Started
              </button>
            </div>
            <div className="text-center mt-5 font-bold">
              <p className="text-black">
                Don’t you have an account?
                <span className="ml-6">
                  <a href="/signup" className="text-[#0047FF]">
                    Sign up
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
