import React from 'react';
import { Link, useLocation } from 'react-router-dom'; // Link와 useLocation import
import Profile from '../assets/images/Profile.png';
import Logo from '../assets/images/Logo.png';

const Header = () => {
  const location = useLocation(); // 현재 경로 확인

  // 특정 경로가 활성화된 상태인지 확인하는 함수
  const isActive = (path) => location.pathname === path;

  return (
    <header className="flex justify-between items-center py-4 px-12 bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="flex items-center space-x-4">
      <Link to="/main">
        <img src={Logo} alt="Logo" className='w-13 h-8'></img>
        </Link>
        <nav className="hidden md:flex space-x-6 pl-8">
          <Link
            to="/mockinterviewchat"
            className={`px-5 ${isActive('/mockinterviewchat') ? 'text-[#0017E4] font-semibold' : 'text-gray-700'} hover:text-blue-500`}
          >
            모의면접실
          </Link>
          <Link
            to="/consulting"
            className={`px-5 ${isActive('/consulting') ? 'text-[#0017E4] font-semibold' : 'text-gray-700'} hover:text-blue-500`}
          >
            면접컨설팅
          </Link>
          <Link
            to="/#"
            className={`px-5 ${isActive('/#') ? 'text-[#0017E4] font-semibold' : 'text-gray-700'} hover:text-blue-500`}
          >
            1:1 채팅
          </Link>
          <Link
            to="/reviews"
            className={`px-5 ${isActive('/reviews') ? 'text-[#0017E4] font-semibold' : 'text-gray-700'} hover:text-blue-500`}
          >
            면접후기
          </Link>
          <Link
            to="/community"
            className={`px-5 ${isActive('/community') ? 'text-[#0017E4] font-semibold' : 'text-gray-700'} hover:text-blue-500`}
          >
            커뮤니티
          </Link>
          <Link
            to="/guide"
            className={`px-5 ${isActive('/guide') ? 'text-[#0017E4] font-semibold' : 'text-gray-700'} hover:text-blue-500`}
          >
            면접 필수 가이드
          </Link>
        </nav>
      </div>
      <div className="flex justify-start items-center space-x-2">
        <Link to="/my">
        <img src={Profile} alt="Profile" className="items-center w-7 h-6" />
        </Link>
      </div>
    </header>
  );
};

export default Header;
