import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import LoginPage from "./pages/Login";
import SignUpPage from "./pages/SignUp";
import MainPage from "./pages/Main";
import Header from "./pages/Header";
import MockInterviewChatPage from "./pages/MockInterviewChat";
import ConsultingPage from "./pages/consulting/Consulting";
import ConsultingDetail from "./pages/consulting/ConsultingDetail";
import InterviewReviewPage from "./pages/interviewreview/InterviewReview";
import InterviewReviewWritePage from "./pages/interviewreview/InterviewReviewWrite";
import InterviewReviewDetailPage from "./pages/interviewreview/InterviewReviewDetail";
import CommunityPage from "./pages/community/Community";
import PostDetailPage from "./pages/community/PostDetail";
import WritePostPage from "./pages/community/WritePost";
import MyPage from "./pages/my/My";
import MyPostsPage from "./pages/my/MyPost";
import GuidePage from "./pages/Guide";
import MyMockInterview from "./pages/my/MyMockInterview";
import MyConsulting from "./pages/my/MyConsulting";
import MockInterviewChatV2 from "./pages/MockInterviewChatV2";

const App = () => {
  const location = useLocation();
  const [posts, setPosts] = useState([]);
  const [interviews, setInterviews] = useState([]);

  // 로컬 스토리지에서 게시글 및 면접 후기 데이터를 불러옴
  useEffect(() => {
    const savedPosts = localStorage.getItem("posts");
    if (savedPosts) setPosts(JSON.parse(savedPosts));

    const savedInterviews = localStorage.getItem("interviews");
    if (savedInterviews) setInterviews(JSON.parse(savedInterviews));
  }, []);

  // 게시글과 면접 후기를 로컬 스토리지에 저장
  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
    localStorage.setItem("interviews", JSON.stringify(interviews));
  }, [posts, interviews]);

  const isHeaderVisible =
    location.pathname !== "/" && location.pathname !== "/signup";

  // 인터뷰 후기 추가 함수
  const addInterview = (newInterview) => {
    setInterviews((prevInterviews) => [...prevInterviews, newInterview]);
  };

  // 게시글 추가 함수
  const addPost = (title, content) => {
    const newPost = {
      title,
      content,
      author: "취뽀 성공기",
      date: new Date().toLocaleDateString(),
    };
    setPosts((prevPosts) => [...prevPosts, newPost]);
  };

  return (
    <>
      {isHeaderVisible && <Header />}
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/main" element={<MainPage />} />
        {/* todo 확인 */}
        <Route path="/mockinterviewchat" element={<MockInterviewChatV2 />} />
        <Route path="/consulting" element={<ConsultingPage />} />
        <Route path="/consulting/:id" element={<ConsultingDetail />} />

        <Route
          path="/reviews"
          element={<InterviewReviewPage interviews={interviews} />}
        />
        <Route
          path="/reviews/:id"
          element={<InterviewReviewDetailPage interviews={interviews} />}
        />
        <Route
          path="/reviews/write"
          element={<InterviewReviewWritePage addInterview={addInterview} />}
        />

        <Route path="/community" element={<CommunityPage posts={posts} />} />
        <Route
          path="/postdetail/:id"
          element={<PostDetailPage posts={posts} />}
        />
        <Route
          path="/writepost"
          element={<WritePostPage addPost={addPost} />}
        />

        <Route path="/my" element={<MyPage />} />
        <Route path="/my-post" element={<MyPostsPage />} />
        <Route path="/my-post" element={<MyPostsPage />} />
        <Route path="/my-mockinterview" element={<MyMockInterview />} />
        <Route path="/my-consulting" element={<MyConsulting />} />
        <Route path="/guide" element={<GuidePage />} />
      </Routes>
    </>
  );
};

// Router로 App을 감싸 useLocation 훅이 정상 작동하도록 설정
const AppWrapper = () => (
  <Router>
    <App />
  </Router>
);

export default AppWrapper;
