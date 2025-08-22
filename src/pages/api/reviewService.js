// src/api/reviewService.js
import axios from "axios";

const BASE_URL = "http://localhost:8080/reviews";

// 모든 면접 후기 조회
export const fetchAllReviews = async () => {
  try {
    const response = await axios.get(BASE_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching all reviews:", error);
    return [];
  }
};

// 면접 후기 생성
export const createReview = async (reviewData) => {
  try {
    // 문자열로 id 생성
    const reviewWithId = { ...reviewData, id: String(Date.now()) }; // 현재 시간을 기반으로 문자열 id 생성
    const response = await axios.post(BASE_URL, reviewWithId);
    return response.data;
  } catch (error) {
    console.error("Error creating review:", error);
    return null;
  }
};

// 상세 면접 후기 조회
export const fetchReviewById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(
      `Error fetching review with id ${id}:`,
      error.response || error.message
    );
    return null;
  }
};

// 면접 후기 업데이트
export const updateReview = async (reviewId, updatedData) => {
  const response = await axios.put(`${BASE_URL}/${reviewId}`, updatedData);
  return response.data;
};

// 면접 후기 삭제
export const deleteReview = async (reviewId) => {
  const response = await axios.delete(`${BASE_URL}/${reviewId}`);
  return response.data;
};

// 면접 후기 키워드 검색
export const searchReviews = async (title, page, size) => {
  const response = await axios.get(`${BASE_URL}/search`, {
    params: { title, page, size },
  });
  return response.data;
};
