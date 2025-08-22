import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  fetchPostDetail,
  updatePost,
  deletePost,
  addCommentToPost,
  updateComment,
  deleteComment,
} from "../api/communityService";
import api from "../api";

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [editCommentIdx, setEditCommentIdx] = useState(null);
  const [replyCommentIdx, setReplyCommentIdx] = useState(null);
  const [reply, setReply] = useState("");
  const [isEditingPost, setIsEditingPost] = useState(false);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedContent, setEditedContent] = useState("");

  useEffect(() => {
    const loadPost = async () => {
      const { data: d } = await api.get(`/api/v1/community/${id}`);
      const { data: c } = await api.get(`/api/v1/community/${id}/comments`);
      setPost(d.data);
      console.log(d.data);
      setComments(c.data || []);
    };
    loadPost();
  }, [id]);

  const handleCommentSubmit = async () => {
    if (!newComment) return;

    // const profileData = JSON.parse(localStorage.getItem("profileData")); // 로컬 스토리지에서 사용자 정보 가져오기
    // const author = profileData ? profileData.fullName : "알 수 없는 사용자"; // 작성자 이름 설정

    // const comment = {
    //   id: Date.now(),
    //   text: newComment,
    //   author: author, // 작성자 이름을 현재 유저의 fullName으로 설정
    //   date: new Date().toLocaleDateString(),
    //   replies: [],
    // };

    await api.post(`/api/v1/community/${id}/comments`, {
      content: newComment,
    });

    const { data: c } = await api.get(`/api/v1/community/${id}/comments`);
    setComments(c.data || []);

    setNewComment("");
  };

  const handleCommentEdit = async (idx) => {
    const updatedComments = [...comments];
    updatedComments[idx].text = newComment;

    await api.put(
      `/api/v1/community/${id}/comments/${updatedComments[idx].id}`,
      {
        content: newComment,
      }
    );

    // fix 데이터정합성을 위해 api 한번 더 요청해서 목록 새로 생성
    const { data: c } = await api.get(`/api/v1/community/${id}/comments`);
    setComments(c.data || []);
    setNewComment("");
    setEditCommentIdx(-1);
  };

  const handleCommentDelete = async (idx) => {
    const commentId = comments[idx].id;
    await api.delete(`/api/v1/community/${id}/comments/${commentId}`, {
      content: newComment,
    });

    const { data: c } = await api.get(`/api/v1/community/${id}/comments`);
    setComments(c.data || []);
  };

  const handleReplySubmit = async (idx) => {
    // if (!reply) return;
    // const profileData = JSON.parse(localStorage.getItem("profileData")); // 로컬 스토리지에서 사용자 정보 가져오기
    // const author = profileData ? profileData.fullName : "알 수 없는 사용자"; // 답변 작성자 이름 설정
    // const updatedComments = [...comments];
    // updatedComments[idx].replies.push({
    //   id: Date.now(),
    //   text: reply,
    //   author: author, // 답변자의 이름을 현재 유저의 fullName으로 설정
    //   date: new Date().toLocaleDateString(),
    // });
    // const updatedPost = await updateComment(
    //   id,
    //   updatedComments[idx].id,
    //   updatedComments[idx]
    // );
    // setComments(updatedPost.comments);
    // setReply("");
    // setReplyCommentIdx(null);
  };

  const handlePostEditMode = () => {
    setEditedTitle(post.title);
    setEditedContent(post.content);
    setIsEditingPost(true);
  };

  const handlePostEdit = async () => {
    await api.put(`/api/v1/community/${id}`, {
      title: editedTitle,
      content: editedContent,
    });

    const { data: d } = await api.get(`/api/v1/community/${id}`);

    setPost(d.data);
    setIsEditingPost(false);
  };

  const handlePostDelete = async () => {
    await api.delete(`/api/v1/community/${id}`);
    navigate("/community");
  };

  return post ? (
    <div className="min-h-screen flex flex-col items-center p-4 pt-20 bg-gray-50">
      <div className="w-full max-w-4xl bg-white p-6 border border-gray-200 rounded-lg shadow-lg mt-8">
        <Link to="/community" className="text-blue-500 mb-4 inline-block">
          &larr; 전체 게시글
        </Link>
        {isEditingPost ? (
          <div className="border border-[#E1E1E1] p-4 mb-4 rounded-lg">
            <input
              type="text"
              className="w-full mb-4 p-2 border rounded-lg"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
            />
            <textarea
              className="w-full p-2 border rounded-lg"
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
            />
            <button
              onClick={handlePostEdit}
              className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-700 mt-4"
            >
              수정 완료
            </button>
          </div>
        ) : (
          <div className="border border-[#E1E1E1] p-4 mb-4 rounded-lg">
            <h1 className="text-2xl font-bold mb-4 text-left">{post.title}</h1>
            <p className="text-gray-500 text-left mb-4">
              작성자: {post.userResponseDto.username}
            </p>
            <p className="mb-4 text-left">{post.content}</p>
            <p className="text-gray-400 text-left">작성일: {post.createAt}</p>
            <div className="mt-4 flex space-x-2">
              <button
                onClick={handlePostEditMode}
                className="text-blue-500 hover:underline"
              >
                수정
              </button>
              <button
                onClick={handlePostDelete}
                className="text-red-500 hover:underline"
              >
                삭제
              </button>
            </div>
          </div>
        )}
        {/* 댓글 입력란 */}
        <div className="mt-6 border border-[#E1E1E1] p-4 rounded-lg">
          <div className="flex items-center space-x-4">
            <textarea
              placeholder="내용을 입력하세요."
              className="w-full p-3 border rounded-lg focus:outline-none"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button
              onClick={handleCommentSubmit}
              className="bg-[#384BF5] text-white py-2 px-10 rounded-full hover:bg-[#2E3DBB] whitespace-nowrap"
            >
              댓글 등록
            </button>
          </div>
        </div>
        {/* 댓글 목록 */}
        <div className="mt-6">
          {comments.length > 0 ? (
            comments.map((comment, idx) => (
              <div
                key={comment.id}
                className="mt-4 p-4 border rounded-lg shadow"
              >
                {editCommentIdx === idx ? (
                  <div className="flex flex-col space-y-2">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="w-full p-2 border rounded-lg focus:outline-none"
                    />
                    <button
                      onClick={() => handleCommentEdit(idx)}
                      className="bg-green-500 text-white py-1 px-2 rounded hover:bg-green-700"
                    >
                      수정 완료
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="text-gray-700">{comment.content}</p>
                    <div className="text-gray-500 text-sm mt-2 flex justify-between">
                      <span>
                        작성자: {comment.userName} | {comment.createdAt}
                      </span>
                      <div className="space-x-2">
                        <button
                          onClick={() => {
                            setEditCommentIdx(idx);
                            setNewComment(comment.content);
                          }}
                          className="text-blue-500 hover:underline"
                        >
                          수정
                        </button>
                        <button
                          onClick={() => handleCommentDelete(idx)}
                          className="text-red-500 hover:underline"
                        >
                          삭제
                        </button>
                        <button
                          onClick={() => setReplyCommentIdx(idx)}
                          className="text-blue-500 hover:underline"
                        >
                          답변 달기
                        </button>
                      </div>
                    </div>
                  </>
                )}
                {/* 답변 등록 UI */}
                {replyCommentIdx === idx && (
                  <div className="mt-4">
                    <textarea
                      placeholder="답변을 입력하세요."
                      className="w-full p-3 border rounded-lg focus:outline-none"
                      value={reply}
                      onChange={(e) => setReply(e.target.value)}
                    />
                    <button
                      onClick={() => handleReplySubmit(idx)}
                      className="mt-3 bg-[#384BF5] text-white py-2 px-4 rounded-full hover:bg-[#2E3DBB]"
                    >
                      답변 등록
                    </button>
                  </div>
                )}
                {/* 답변 목록 */}
                {comment.replies && comment.replies.length > 0 && (
                  <div className="mt-4 ml-6">
                    {comment.replies.map((reply) => (
                      <div
                        key={reply.id}
                        className="mt-2 p-2 border rounded-lg bg-gray-100"
                      >
                        <p className="text-gray-700">{reply.text}</p>
                        <div className="text-gray-500 text-sm mt-2">
                          <span>답변자: {reply.author}</span> |{" "}
                          <span>{reply.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-500 mt-4">댓글이 없습니다.</p>
          )}
        </div>
      </div>
    </div>
  ) : (
    <p>게시글을 불러오는 중입니다...</p>
  );
};

export default PostDetail;
