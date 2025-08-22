import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Login_Image from "../assets/images/Login_Image.png";
import Attach_File from "../assets/images/Attach_File.png";
import Logo from "../assets/images/Logo.png";
import api from "./api";

const SignUp = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [fileName, setFileName] = useState("");
  const [role, setRole] = useState(""); // Role 상태 추가
  const [university, setUniversity] = useState("");
  const [career, setCareer] = useState("");
  const [introduction, setIntroduction] = useState("");
  const [expertise, setExpertise] = useState("");
  const [availableTimes, setAvailableTimes] = useState("");
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      setFileName(event.target.files[0].name);
    }
  };

  // 회원가입 처리 함수
  const handleSignUp = async () => {
    // role에 따라 다른 API 엔드포인트 사용
    const apiUrl =
      role === "Coach"
        ? "/api/v1/sign/sign-up/coach-details"
        : "/api/v1/sign/sign-up";

    // Coach일 경우 추가 필드를 포함, User일 경우 기본 필드만 전송
    const userData =
      role === "Coach"
        ? {
            name: name,
            fullName: name,
            number: phoneNumber,
            email,
            password,
            phoneNumber,
            fileName,
            roles: "ROLE_COACH",
            university,
            career,
            introduction,
            expertise,
            availableTimes,
          }
        : {
            name: name,
            fullName: name,
            number: phoneNumber,
            email,
            password,
            phoneNumber,
            fileName,
            roles: "ROLE_USER",
          };

    try {
      const response = await api.post(apiUrl, userData);

      if (response.status === 200) {
        alert("회원가입 성공! 로그인 페이지로 이동합니다.");
        localStorage.setItem("profileData", JSON.stringify(userData));
        navigate("/");
      } else {
        alert("회원가입 실패!");
      }
    } catch (error) {
      console.error("회원가입 요청 중 오류 발생:", error);
      alert("회원가입 실패!");
    }
  };

  const handleRoleChange = (e) => {
    setRole(e.target.value);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div
        className="bg-white rounded-lg shadow-custom flex flex-col md:flex-row w-full max-w-4xl p-4 m-4"
        style={{ boxShadow: "6px 6px 10px 4px rgba(33, 52, 101, 0.31)" }}
      >
        <div className="relative flex w-full flex-col lg:flex-row md:flex-row">
          <div className="flex justify-center items-center py-2 w-full md:w-1/2">
            <img src={Login_Image} alt="Login" className="w-full h-auto" />
            <img
              src={Logo}
              alt="Logo"
              className="absolute left-50"
              style={{ top: "4.82rem", width: "25%" }}
            />
          </div>
          <div className="p-4 flex flex-col justify-center w-full md:w-1/2">
            <h2 className="text-3xl font-bold mb-3 text-responsive">Sign Up</h2>
            <div className="text-xs text-gray-400 mb-4 text-responsive">
              Welcome to MockView! Start your AI-powered mock interview with a
              simple sign up.
            </div>
            <div className="mb-3">
              <label className="block text-gray-500 font-bold mb-1 text-responsive">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Please enter your name"
                className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs placeholder-gray-300"
              />
            </div>
            <div className="mb-3">
              <label className="block text-gray-500 font-bold mb-1 text-responsive">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Please enter your password"
                className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs placeholder-gray-300"
              />
            </div>
            <div className="mb-3">
              <label className="block text-gray-500 font-bold mb-1 text-responsive">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Please enter your email"
                className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs placeholder-gray-300"
              />
            </div>
            <div className="mb-3">
              <label className="block text-gray-500 font-bold mb-1 text-responsive">
                Phone Number
              </label>
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Please enter your number"
                className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs placeholder-gray-300"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-500 font-bold mb-1 text-responsive">
                Profile Url
              </label>
              <div className="flex items-center">
                <input
                  id="file-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <div className="flex items-center w-full">
                  <input
                    type="text"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    placeholder="Please attach a file"
                    className="border-b-2 border-gray-500 w-full text-gray-300 focus:text-black focus:border-blue-500 outline-none py-1 text-xs"
                  />
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer flex items-center ml-2"
                  >
                    <img
                      src={Attach_File}
                      alt="Attach File"
                      className="w-6 h-6"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-500 font-bold mb-1 text-responsive">
                Roles
              </label>
              <select
                value={role}
                onChange={handleRoleChange}
                className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs text-gray-500"
              >
                <option value="" disabled>
                  Select Role
                </option>
                <option value="User">User</option>
                <option value="Coach">Coach</option>
              </select>
            </div>

            {role === "Coach" && (
              <>
                <div className="mb-3">
                  <label className="block text-gray-500 font-bold mb-1 text-responsive">
                    University
                  </label>
                  <input
                    type="text"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    placeholder="Please enter your university"
                    className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs placeholder-gray-300"
                  />
                </div>
                <div className="mb-3">
                  <label className="block text-gray-500 font-bold mb-1 text-responsive">
                    Career
                  </label>
                  <textarea
                    value={career}
                    onChange={(e) => setCareer(e.target.value)}
                    placeholder="Please enter your career details"
                    className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs placeholder-gray-300"
                  />
                </div>
                <div className="mb-3">
                  <label className="block text-gray-500 font-bold mb-1 text-responsive">
                    Introduction
                  </label>
                  <textarea
                    value={introduction}
                    onChange={(e) => setIntroduction(e.target.value)}
                    placeholder="Please introduce yourself"
                    className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs placeholder-gray-300"
                  />
                </div>
                <div className="mb-3">
                  {/* 백 DB를 사용해야함 (임의의 데이터로 수정이 필요) */}
                  <label className="block text-gray-500 font-bold mb-1 text-responsive">
                    Expertise
                  </label>
                  <select
                    value={expertise}
                    onChange={(e) => setExpertise(e.target.value)}
                    className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs text-gray-500"
                  >
                    <option value="" disabled>
                      Select Expertise
                    </option>
                    <option value="SOFTWARE_ENGINEERING">
                      Software Engineering
                    </option>
                    <option value="DATA_SCIENCE">Data Science</option>
                    <option value="FINANCE">Finance</option>
                    <option value="MARKETING">Marketing</option>
                    <option value="CONSULTING">Consulting</option>
                    <option value="HUMAN_RESOURCES">Human Resources</option>
                    <option value="PROJECT_MANAGEMENT">
                      Project Management
                    </option>
                    <option value="SALES">Sales</option>
                    <option value="PUBLIC_SERVICE">Public Service</option>
                    <option value="HEALTHCARE">Healthcare</option>
                    <option value="EDUCATION">Education</option>
                    <option value="ENTREPRENEURSHIP">Entrepreneurship</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                <div className="mb-3">
                  {/* 백 DB를 사용해야함 (임의의 데이터로 수정이 필요) */}
                  <label className="block text-gray-500 font-bold mb-1 text-responsive">
                    Available Times
                  </label>
                  <select
                    value={availableTimes}
                    onChange={(e) => setAvailableTimes(e.target.value)}
                    className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs text-gray-500"
                  >
                    <option value="" disabled>
                      Select Available Times
                    </option>
                    <option value="WEEKDAY_MORNING">
                      Weekday Morning (8:00 - 12:00)
                    </option>
                    <option value="WEEKDAY_AFTERNOON">
                      Weekday Afternoon (12:00 - 18:00)
                    </option>
                    <option value="WEEKDAY_EVENING">
                      Weekday Evening (18:00 - 22:00)
                    </option>
                    <option value="WEEKEND_MORNING">
                      Weekend Morning (9:00 - 12:00)
                    </option>
                    <option value="WEEKEND_AFTERNOON">
                      Weekend Afternoon (12:00 - 18:00)
                    </option>
                    <option value="WEEKEND_EVENING">
                      Weekend Evening (18:00 - 22:00)
                    </option>
                  </select>
                </div>
              </>
            )}

            <div className="flex justify-center mt-6">
              <button
                onClick={handleSignUp}
                className="bg-[#0047FF] text-white font-bold py-2 px-8 rounded-lg shadow-lg transition duration-300 ease-in-out transform hover:scale-105 hover:bg-blue-600"
              >
                Go to Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

////
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Login_Image from "../assets/images/Login_Image.png";
// import Attach_File from "../assets/images/Attach_File.png";
// import Logo from "../assets/images/Logo.png";
// import api from "./api";

// const SignUp = () => {
//   const [name, setName] = useState("");
//   const [password, setPassword] = useState("");
//   const [email, setEmail] = useState("");
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [fileName, setFileName] = useState("");
//   const navigate = useNavigate();

//   const handleFileChange = (event) => {
//     if (event.target.files.length > 0) {
//       setFileName(event.target.files[0].name);
//     }
//   };

//   // 회원가입 처리 후 /(Login)으로 이동
//   const handleSignUp = async () => {
//     const userData = {
//       name: name,
//       fullName: name,
//       number: phoneNumber,
//       email,
//       password,
//       phoneNumber,
//       profile: fileName,
//       profileUrl: fileName,
//       roles: "ROLE_USER",
//     };
//     try {
//       console.log(userData, "zz");
//       const response = await api.post("/api/v1/sign/sign-up", userData);

//       if (response.status === 200) {
//         alert("회원가입 성공! 로그인 페이지로 이동합니다.");

//         // 가입한 정보 로컬 스토리지에 저장
//         localStorage.setItem("profileData", JSON.stringify(userData));

//         navigate("/");
//       } else {
//         alert("회원가입 실패!");
//       }
//     } catch (error) {
//       console.error("회원가입 요청 중 오류 발생:", error);
//       alert("회원가입 실패!");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">
//       <div
//         className="bg-white rounded-lg shadow-custom flex flex-col md:flex-row w-full max-w-4xl p-4 m-4"
//         style={{ boxShadow: "6px 6px 10px 4px rgba(33, 52, 101, 0.31)" }}
//       >
//         <div className="relative flex w-full flex-col lg:flex-row md:flex-row">
//           <div className="flex justify-center items-center py-2 w-full md:w-1/2">
//             <img src={Login_Image} alt="Login" className="w-full h-auto" />
//             <img
//               src={Logo}
//               alt="Logo"
//               className="absolute left-50"
//               style={{ top: "4.82rem", width: "25%" }}
//             />
//           </div>
//           <div className="p-4 flex flex-col justify-center w-full md:w-1/2">
//             <h2 className="text-3xl font-bold mb-3 text-responsive">Sign Up</h2>
//             <div className="text-xs text-gray-400 mb-4 text-responsive">
//               Welcome to MockView! Start your AI-powered mock interview with a
//               simple sign up.
//             </div>
//             <div className="mb-3">
//               <label className="block text-gray-500 font-bold mb-1 text-responsive">
//                 Name
//               </label>
//               <input
//                 type="text"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 placeholder="Please enter your name"
//                 className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs placeholder-gray-300"
//               />
//             </div>
//             <div className="mb-3">
//               <label className="block text-gray-500 font-bold mb-1 text-responsive">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Please enter your password"
//                 className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs placeholder-gray-300"
//               />
//             </div>
//             <div className="mb-3">
//               <label className="block text-gray-500 font-bold mb-1 text-responsive">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="Please enter your email"
//                 className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs placeholder-gray-300"
//               />
//             </div>
//             <div className="mb-3">
//               <label className="block text-gray-500 font-bold mb-1 text-responsive">
//                 Phone Number
//               </label>
//               <input
//                 type="text"
//                 value={phoneNumber}
//                 onChange={(e) => setPhoneNumber(e.target.value)}
//                 placeholder="Please enter your number"
//                 className="w-full border-b-2 border-gray-500 focus:border-blue-500 outline-none py-1 text-xs placeholder-gray-300"
//               />
//             </div>
//             <div className="mb-4">
//               <label className="block text-gray-500 font-bold mb-1 text-responsive">
//                 Profile Url
//               </label>
//               <div className="flex items-center">
//                 <input
//                   id="file-upload"
//                   type="file"
//                   accept="image/*"
//                   className="hidden"
//                   onChange={handleFileChange}
//                 />
//                 <div className="flex items-center w-full">
//                   <input
//                     type="text"
//                     value={fileName}
//                     onChange={(e) => setFileName(e.target.value)}
//                     placeholder="Please attach a file"
//                     className="border-b-2 border-gray-500 w-full text-gray-300 focus:text-black focus:border-blue-500 outline-none py-1 text-xs"
//                   />
//                   <label
//                     htmlFor="file-upload"
//                     className="cursor-pointer flex items-center ml-2"
//                   >
//                     <img
//                       src={Attach_File}
//                       alt="Attach File"
//                       className="w-6 h-6"
//                     />
//                   </label>
//                 </div>
//               </div>
//             </div>
//             <div className="flex justify-center mt-6">
//               <button
//                 onClick={handleSignUp} // 로그인 페이지로 이동
//                 className="bg-[#0047FF] text-white font-bold py-2 px-8 rounded-lg shadow-lg transition duration-300 ease-in-out transform hover:scale-105 hover:bg-blue-600"
//               >
//                 Go to Login
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignUp;
