// export const createPost = async (post) => {
//   const user = getCurrentUser();
//   if (!user) {
//     alert("로그인이 필요합니다."); // 또는 로그인 페이지로 리다이렉트
//     return;
//   }

//   const authorFullName = await getAuthorFullName(user.id);
//   const newPost = { ...post, author: authorFullName };

//   try {
//     const response = await axios.post(API_BASE_URL, newPost);
//     return response.data;
//   } catch (error) {
//     console.error("게시글을 생성하는 데 실패했습니다:", error);
//     throw error;
//   }
// };
// src/api/authService.js
export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null; // 로컬 스토리지에서 사용자 정보 가져오기
};
