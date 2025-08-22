import React from 'react';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      {/* 상단 영역 */}
      <div className="w-full max-w-4xl">
        {/* 검색 영역 */}
        <div className="flex justify-between items-center">
          <p className="text-gray-500">전체 0 건</p>
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="pl-4 pr-10 py-1 rounded-full border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:bord-gray-500"
            />
            <button className="absolute right-3 top-1 text-gray-500">
              &#x2715;
            </button>
          </div>
        </div>

        {/* 컨설팅 내용 */}
        <div className="mt-8 border border-gray-300 rounded-lg h-80 flex items-center justify-center">
          <p className="text-gray-500">컨설팅 내용 없음</p>
        </div>
      </div>
    </div>
  );
};

export default App;
