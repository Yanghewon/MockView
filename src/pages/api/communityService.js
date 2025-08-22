import axios from "axios";

const API_BASE_URL = "http://localhost:8080/community";

// 모든 커뮤니티 게시글 조회
export const fetchPosts = async () => {
  try {
    const response = await axios.get(API_BASE_URL);
    const posts = response.data;

    // 각 게시글에 작성자의 fullName을 author로 추가 (userId 기반으로 설정)
    const postsWithAuthors = posts.map((post) => ({
      ...post,
      author: post.author || "알 수 없는 사용자", // 기존 작성자의 이름을 유지
    }));

    return postsWithAuthors;
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
};

// 커뮤니티 게시글 생성
export const createPost = async (postData) => {
  try {
    // 문자열로 id 생성
    const postWithId = { ...postData, id: String(Date.now()) }; // 현재 시간을 기반으로 문자열 id 생성
    const response = await axios.post(API_BASE_URL, postWithId);
    return response.data;
  } catch (error) {
    console.error("Error creating post:", error);
    return null;
  }
};

// 게시글 상세 조회
export const fetchPostDetail = async (postId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${postId}`);
    return response.data;
  } catch (error) {
    console.error(
      `Error fetching post with id ${postId}:`,
      error.response || error.message
    );
    return null;
  }
};
// 모든 커뮤니티 게시글 조회
export const fetchCommunityPosts = async () => {
  try {
    const response = await axios.get(API_BASE_URL);
    return response.data; // 커뮤니티 게시글 데이터 반환
  } catch (error) {
    console.error("Error fetching community posts:", error);
    return [];
  }
};

// 게시글 업데이트
export const updatePost = async (postId, updatedData) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/${postId}`, updatedData);
    return response.data;
  } catch (error) {
    console.error("Error updating post:", error);
    throw error;
  }
};

// 게시글 삭제
export const deletePost = async (postId) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/${postId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting post:", error);
    throw error;
  }
};

// 제목으로 게시글 검색
export const searchPostsByTitle = async (title, page = 1, size = 10) => {
  try {
    const response = await axios.get(API_BASE_URL, {
      params: {
        title_like: title,
        _page: page,
        _limit: size,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error searching posts by title:", error);
    return [];
  }
};

// 게시글에 댓글 추가
export const addCommentToPost = async (postId, comment) => {
  const profileData = JSON.parse(localStorage.getItem("profileData"));
  if (!profileData || !profileData.fullName) {
    alert("로그인이 필요합니다.");
    return null;
  }

  const post = await fetchPostDetail(postId);
  const updatedComments = [
    ...(post.comments || []),
    { ...comment, author: profileData.fullName, id: String(Date.now()) },
  ];
  const updatedPost = { ...post, comments: updatedComments };

  try {
    const response = await axios.put(`${API_BASE_URL}/${postId}`, updatedPost);
    return response.data;
  } catch (error) {
    console.error("Error adding comment to post:", error);
    throw error;
  }
};

// 댓글 수정
export const updateComment = async (postId, commentId, updatedComment) => {
  const post = await fetchPostDetail(postId);
  const updatedComments = post.comments.map((comment) =>
    comment.id === commentId ? { ...comment, ...updatedComment } : comment
  );
  const updatedPost = { ...post, comments: updatedComments };

  try {
    const response = await axios.put(`${API_BASE_URL}/${postId}`, updatedPost);
    return response.data;
  } catch (error) {
    console.error("Error updating comment:", error);
    throw error;
  }
};

// 댓글 삭제
export const deleteComment = async (postId, commentId) => {
  const post = await fetchPostDetail(postId);
  const updatedComments = post.comments.filter(
    (comment) => comment.id !== commentId
  );
  const updatedPost = { ...post, comments: updatedComments };

  try {
    const response = await axios.put(`${API_BASE_URL}/${postId}`, updatedPost);
    return response.data;
  } catch (error) {
    console.error("Error deleting comment:", error);
    throw error;
  }
};

// 특정 게시글의 모든 댓글 조회
export const fetchCommentsForPost = async (postId) => {
  try {
    const post = await fetchPostDetail(postId);
    return post.comments || [];
  } catch (error) {
    console.error("Error fetching comments for post:", error);
    return [];
  }
};
